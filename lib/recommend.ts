import { Answers, Format, Goal, Platform, Recommendation } from "./types";
import { PLATFORMS } from "./platforms";
import { INTEREST_LABEL, NICHE_IDEAS } from "./questions";

const REQUIRED = ["format", "face", "time", "goal", "consistency"];

export function isComplete(a: Answers): boolean {
  return (
    (a.interests?.length ?? 0) >= 1 &&
    REQUIRED.every((k) => (a[k]?.length ?? 0) >= 1)
  );
}

// Q2(표현방식) -> 실제 콘텐츠 포맷
const FORMAT_MAP: Record<string, Format[]> = {
  text: ["text", "newsletter"],
  talk: ["longvideo", "audio"],
  photo: ["photo"],
  short: ["shortvideo"],
  edit: ["longvideo", "shortvideo"],
};

export const FORMAT_LABEL: Record<string, { label: string; emoji: string }> = {
  text: { label: "글", emoji: "✍️" },
  talk: { label: "영상·음성", emoji: "🎤" },
  photo: { label: "사진·이미지", emoji: "📸" },
  short: { label: "숏폼 영상", emoji: "⚡" },
  edit: { label: "영상", emoji: "🎬" },
};

const FORMAT_REASON: Record<string, string> = {
  text: "글쓰기가 편한 당신에게 잘 맞아요",
  talk: "말로 설명하는 강점을 살릴 수 있어요",
  photo: "사진·비주얼로 승부하기 좋아요",
  short: "짧고 임팩트 있는 포맷이에요",
  edit: "영상 편집 역량을 살릴 수 있어요",
};

const GOAL_REASON: Record<Goal, string> = {
  money: "수익화 잠재력이 큰 편이에요",
  brand: "전문성·브랜딩을 쌓기 좋아요",
  record: "부담 없이 꾸준히 기록하기 좋아요",
  connect: "팬들과 소통하기 좋은 채널이에요",
  influence: "영향력·성장에 유리해요",
};

const TIME_BUDGET: Record<string, number> = {
  t_low: 1,
  t_mid: 2,
  t_high: 3,
  t_max: 4,
};

function scorePlatform(p: Platform, a: Answers): Recommendation {
  const fmtPrefs = a.format?.length ? a.format : ["text"];
  const userFormats = Array.from(
    new Set(fmtPrefs.flatMap((f) => FORMAT_MAP[f] ?? []))
  );
  const time = a.time?.[0] ?? "t_mid";
  const face = a.face?.[0] ?? "voice_ok";
  const goals = (a.goal?.length ? a.goal : ["record"]) as Goal[];
  const reasons: string[] = [];

  // 1) 포맷 매칭 (최대 45) — 선택한 포맷 중 하나라도 맞으면 가점
  const primary = userFormats[0];
  let format = 10;
  if (primary && p.formats.includes(primary)) format = 45;
  else if (p.formats.some((f) => userFormats.includes(f))) format = 38;
  if (format >= 38) {
    const matchedPref =
      fmtPrefs.find((fp) =>
        (FORMAT_MAP[fp] ?? []).some((f) => p.formats.includes(f))
      ) ?? fmtPrefs[0];
    reasons.push(FORMAT_REASON[matchedPref]);
  }

  // 2) 얼굴/목소리 (최대 15)
  let faceScore: number;
  if (face === "faceless") {
    faceScore = p.faceExposure === "none" ? 15 : 6;
    if (p.faceExposure === "none") reasons.push("얼굴 노출 없이 시작할 수 있어요");
  } else if (face === "voice_ok") {
    faceScore =
      p.faceExposure === "voice" ? 15 : p.faceExposure === "none" ? 13 : 9;
  } else {
    faceScore = p.faceExposure === "optional" ? 15 : 11;
  }

  // 3) 시간 여유 vs 제작 부담 (최대 15)
  const budget = TIME_BUDGET[time] ?? 2;
  let timeScore: number;
  if (budget >= p.effort + 1) timeScore = 15;
  else if (budget === p.effort) timeScore = 12;
  else if (budget === p.effort - 1) timeScore = 7;
  else timeScore = 3;
  if (p.effort === 3 && budget <= 1)
    reasons.push("※ 제작 부담이 커서, 시간이 늘면 도전하기 좋아요");

  // 4) 목표 적합도 (최대 25) — 선택한 목표 중 가장 잘 맞는 값 기준
  const gf = Math.max(...goals.map((g) => p.goalFit[g] ?? 1));
  const goalScore = gf === 3 ? 25 : gf === 2 ? 16 : 8;
  if (gf === 3) {
    const bestGoal = goals.find((g) => (p.goalFit[g] ?? 1) === 3);
    if (bestGoal) reasons.push(GOAL_REASON[bestGoal]);
  }

  if (goals.includes("influence") && p.growthSpeed === 3)
    reasons.push("지금 가장 빠르게 성장할 수 있는 채널이에요");

  const score = Math.min(100, Math.round(format + faceScore + timeScore + goalScore));
  // 중복 제거 + 최대 3개
  const uniqueReasons = Array.from(new Set(reasons)).slice(0, 3);
  return { platform: p, score, reasons: uniqueReasons };
}

export function recommendPlatforms(a: Answers, top = 3): Recommendation[] {
  return PLATFORMS.map((p) => scorePlatform(p, a))
    .sort((x, y) => y.score - x.score)
    .slice(0, top);
}

export function recommendedCategories(a: Answers) {
  return (a.interests ?? []).map((v) => ({
    value: v,
    label: INTEREST_LABEL[v] ?? v,
    ideas: NICHE_IDEAS[v] ?? [],
  }));
}

const CONSISTENCY_TIP: Record<string, string> = {
  daily: "매일 조금씩 쌓는 스타일이니, 짧게라도 ‘매일 한 번 손대기’를 습관으로 만들면 강력해요.",
  burst: "몰아서 하는 편이라면, 하루 날 잡고 여러 개를 미리 만들어 ‘예약 발행’으로 주기를 맞춰보세요.",
  quality: "완성도를 중시하니, 개수 욕심보다 ‘적게 자주’로 퀄리티를 지키는 게 잘 맞아요.",
};

export function cadencePlan(a: Answers, top: Platform) {
  const time = a.time?.[0] ?? "t_mid";
  const mult: Record<string, number> = {
    t_low: 0.55,
    t_mid: 0.85,
    t_high: 1,
    t_max: 1.2,
  };
  const postsPerWeek = Math.max(
    1,
    Math.min(7, Math.round(top.postsPerWeek * (mult[time] ?? 1)))
  );
  const consistency = a.consistency?.[0] ?? "daily";
  return {
    postsPerWeek,
    base: top.cadence,
    tip: CONSISTENCY_TIP[consistency] ?? CONSISTENCY_TIP.daily,
  };
}

// ── 결과 화면: '왜 이 플랫폼인지' 근거 + 첫 발행 실행 스텝 ──────────────

const FACE_TAG: Record<string, string> = {
  face_ok: "😎 얼굴 노출 OK",
  voice_ok: "🎧 목소리만 OK",
  faceless: "🙈 얼굴·목소리 비공개",
};
const TIME_TAG: Record<string, string> = {
  t_low: "⏱️ 주 2시간 이하",
  t_mid: "🕒 주 3~5시간",
  t_high: "🕘 주 6~10시간",
  t_max: "🔥 주 10시간+",
};
const GOAL_TAG: Record<Goal, string> = {
  money: "💰 수익화",
  brand: "🏅 브랜딩",
  record: "📓 기록",
  connect: "🤝 소통",
  influence: "🚀 빠른 성장",
};

// 사용자가 고른 답변을 압축 태그로 — 추천의 '입력'을 눈에 보이게
export function answerTags(a: Answers): string[] {
  const fmtPrefs = a.format?.length ? a.format : ["text"];
  const tags: string[] = [];
  fmtPrefs.forEach((f) => {
    const fl = FORMAT_LABEL[f];
    if (fl) tags.push(`${fl.emoji} ${fl.label}`);
  });
  const face = a.face?.[0];
  if (face && FACE_TAG[face]) tags.push(FACE_TAG[face]);
  const time = a.time?.[0];
  if (time && TIME_TAG[time]) tags.push(TIME_TAG[time]);
  const goals = (a.goal?.length ? a.goal : ["record"]) as Goal[];
  goals.forEach((g) => GOAL_TAG[g] && tags.push(GOAL_TAG[g]));
  return tags;
}

// #1 플랫폼이 왜 뽑혔는지: 내 답변 태그 + 한 문장 + 근거 목록
export function whyThisPlatform(a: Answers, rec: Recommendation) {
  const p = rec.platform;
  return {
    sentence: `이렇게 답하신 조합에는 '${p.tagline}'인 ${p.name}이(가) 가장 잘 맞아요.`,
    tags: answerTags(a),
    reasons: rec.reasons,
    goodFit: p.goodFit,
  };
}

export type LaunchStep = {
  n: number;
  title: string;
  desc: string;
  href?: string;
  cta?: string;
};

// 첫 콘텐츠 발행까지, 오늘 바로 밟는 3스텝
export function firstContentSteps(a: Answers, top: Platform): LaunchStep[] {
  return [
    {
      n: 1,
      title: `${top.name} 계정 만들기`,
      desc: "채널을 열고 닉네임·주제·프로필 한 줄만 먼저 정해요.",
      href: top.url,
      cta: `${top.name} 열기 ↗`,
    },
    {
      n: 2,
      title: "첫 주제 1개 고르기",
      desc: "아래 '첫 콘텐츠 아이디어 10'에서 끌리는 제목 하나를 복사하세요.",
    },
    {
      n: 3,
      title: "이번 주 안에 1개 발행",
      desc: `${top.cadence} 주기의 첫 걸음. '완벽'보다 '완성해서 올리기'가 먼저예요.`,
    },
  ];
}

export type RoadmapStage = {
  n: number;
  title: string;
  tag?: string;
  desc: string;
  actions: string[];
};

export function roadmapStages(top: Platform): RoadmapStage[] {
  return [
    {
      n: 0,
      title: "세팅",
      tag: "지금 여기",
      desc: "채널을 열고 컨셉을 정합니다.",
      actions: [
        `${top.name} 계정 개설`,
        "닉네임·주제·프로필 한 줄 정하기",
        "첫 콘텐츠 1개 발행",
      ],
    },
    {
      n: 1,
      title: "축적",
      desc: "정해진 주기로 꾸준히 쌓습니다.",
      actions: [
        "추천 주기대로 30개까지 발행",
        "‘완벽’보다 ‘완성·발행’ 우선",
        "잘 되는 소재 메모해두기",
      ],
    },
    {
      n: 2,
      title: "성장",
      desc: "데이터를 보고 잘 되는 걸 키웁니다.",
      actions: [
        "조회·유입 통계 확인",
        "반응 좋은 주제 더 깊게(더블다운)",
        "구독·이웃·팔로워 늘리기",
      ],
    },
    {
      n: 3,
      title: "수익화",
      desc: "수익 채널을 붙입니다.",
      actions: [
        `${top.monetize} 조건 확인·신청`,
        "첫 제휴·협찬 시도",
        "수익·성과 기록 시작",
      ],
    },
    {
      n: 4,
      title: "확장",
      desc: "나만의 시스템으로 지속합니다.",
      actions: [
        "2번째 채널로 확장",
        "나만의 포맷·브랜딩 확립",
        "지속 가능한 제작 루틴 만들기",
      ],
    },
  ];
}
