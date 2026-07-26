import { Answers, Goal } from "./types";

// 답변을 종합해 '나의 크리에이터 유형'을 부여합니다.
export type CreatorType = {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  desc: string;
  strengths: string[];
  watchouts: string[];
  // 점수 계산용 신호
  formats: string[]; // Q2(표현방식) 값
  goals: Goal[];
  interests?: string[];
  consistency?: string[];
};

export const CREATOR_TYPES: CreatorType[] = [
  {
    id: "builder",
    name: "정보형 빌더",
    emoji: "🧱",
    tagline: "검색되는 콘텐츠로 자산을 쌓는 타입",
    desc: "필요한 정보를 잘 정리해 오래 읽히는 글을 만드는 스타일이에요. 한 번 써두면 검색으로 계속 유입되는 ‘자산형’ 콘텐츠에 강합니다.",
    strengths: ["검색 유입에 강함", "한 번 만들면 오래 읽힘", "전문성·신뢰가 쌓임"],
    watchouts: ["초반엔 반응이 느릴 수 있어요(검색 노출까지 시간)", "꾸준함이 성패를 가릅니다"],
    formats: ["text"],
    goals: ["money", "brand"],
    interests: ["tech", "money", "growth", "travel", "food"],
  },
  {
    id: "sharer",
    name: "일상 공유형",
    emoji: "🌿",
    tagline: "진솔한 일상으로 팬과 가까워지는 타입",
    desc: "특별한 소재가 아니어도 나의 하루와 관점을 나누며 공감을 얻는 스타일이에요. 소재가 잘 마르지 않고, 팬과의 거리가 가깝습니다.",
    strengths: ["소재 고갈이 적음(일상)", "공감·친근함으로 팬 형성", "부담 없이 시작 가능"],
    watchouts: ["나만의 한 줄 컨셉이 없으면 묻히기 쉬움", "‘그냥 일상’보다 관점을 얹어보세요"],
    formats: ["photo", "text"],
    goals: ["record", "connect"],
    interests: ["daily", "food", "travel", "parenting", "pet"],
  },
  {
    id: "expert",
    name: "전문가·멘토형",
    emoji: "🎓",
    tagline: "깊이로 신뢰를 얻는 타입",
    desc: "한 분야를 깊게 파고들어 배움을 주는 스타일이에요. 뉴스레터·브런치·강연 등으로 자연스럽게 확장되고, 팬의 충성도가 높습니다.",
    strengths: ["깊이로 강한 신뢰 형성", "브랜딩·확장(출간·강연)에 유리", "충성도 높은 구독자"],
    watchouts: ["완벽주의로 발행이 늦어지기 쉬움", "‘적게 자주’로 리듬을 지키세요"],
    formats: ["text", "talk"],
    goals: ["brand"],
    interests: ["growth", "tech", "money"],
  },
  {
    id: "entertainer",
    name: "엔터테이너형",
    emoji: "🎬",
    tagline: "에너지와 재미로 사람을 끌어당기는 타입",
    desc: "말과 영상으로 몰입감을 만드는 스타일이에요. 사람을 즐겁게 하고 끌어당기는 힘이 있어, 잘 맞으면 성장 속도가 가파릅니다.",
    strengths: ["몰입도·전파력이 큼", "개인 매력으로 팬덤 형성", "잘 되면 성장 가팔라짐"],
    watchouts: ["제작 부담이 큼 — 시간 확보 필수", "포맷을 단순화해 지속 가능하게"],
    formats: ["talk", "edit"],
    goals: ["influence", "connect"],
    interests: ["game", "daily", "culture"],
  },
  {
    id: "sprinter",
    name: "트렌드 스프린터",
    emoji: "⚡",
    tagline: "짧고 빠르게 치고 나가는 타입",
    desc: "숏폼으로 트렌드에 빠르게 올라타 도달을 폭발시키는 스타일이에요. 초기 성장 속도가 가장 빠른 유형입니다.",
    strengths: ["도달·성장 속도가 가장 빠름", "트렌드 활용에 강함", "제작이 비교적 가벼움"],
    watchouts: ["조회수 기복이 큼(롤러코스터)", "수익화까진 시간 — 팬을 다른 채널로 모으기"],
    formats: ["short"],
    goals: ["influence"],
    consistency: ["daily"],
  },
  {
    id: "visualist",
    name: "비주얼 스토리텔러",
    emoji: "📸",
    tagline: "감각과 이미지로 브랜딩하는 타입",
    desc: "사진·비주얼로 분위기와 감각을 파는 스타일이에요. 브랜딩과 협찬·공동구매로 연결하기 좋고, 취향으로 팬을 모읍니다.",
    strengths: ["비주얼·감각으로 강한 브랜딩", "협찬·공구 연결이 쉬움", "취향 기반 팬 형성"],
    watchouts: ["사진 퀄리티의 일관성이 필요", "저장·공유되는 ‘정보성’을 섞으면 성장 빨라짐"],
    formats: ["photo"],
    goals: ["brand", "connect"],
    interests: ["beauty", "travel", "food", "culture"],
  },
];

export function pickCreatorType(a: Answers): CreatorType {
  const formats = a.format ?? [];
  const goals = a.goal ?? [];
  const consistency = a.consistency?.[0];
  const interests = a.interests ?? [];

  let best = CREATOR_TYPES[0];
  let bestScore = -1;

  for (const t of CREATOR_TYPES) {
    let s = 0;
    if (formats.some((f) => t.formats.includes(f))) s += 4;
    if (goals.some((g) => (t.goals as string[]).includes(g))) s += 4;
    if (consistency && t.consistency?.includes(consistency)) s += 1.5;
    if (t.interests)
      s += interests.filter((i) => t.interests!.includes(i)).length * 1.5;
    if (s > bestScore) {
      bestScore = s;
      best = t;
    }
  }
  return best;
}
