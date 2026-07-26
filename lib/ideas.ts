import { Answers } from "./types";
import { recommendedCategories } from "./recommend";

// 관심사(니치) × 앵글(콘텐츠 각도)을 조합해 바로 쓸 수 있는 콘텐츠 아이디어를 만듭니다.
const ANGLES: ((t: string) => string)[] = [
  (t) => `${t}, 완전 초보를 위한 시작 가이드`,
  (t) => `${t} 직접 해보고 느낀 솔직 후기`,
  (t) => `${t} 할 때 흔한 실수 5가지`,
  (t) => `돈·시간 아끼는 ${t} 꿀팁 모음`,
  (t) => `${t} 입문 준비물·필수템 체크리스트`,
  (t) => `${t} TOP 5 추천`,
  (t) => `하루 만에 시작하는 ${t}`,
  (t) => `${t}, 가장 많이 받는 질문 Q&A`,
  (t) => `${t} 한 달 해보고 바뀐 점`,
  (t) => `${t} 하기 전에 알았으면 좋았을 것`,
  (t) => `${t}, 가성비 끝판왕 정리`,
  (t) => `초보가 ${t}에서 자주 하는 착각`,
];

const FORMAT_HINT: Record<string, string> = {
  text: "블로그 글",
  talk: "영상·음성",
  photo: "사진·릴스",
  short: "숏폼 30초",
  edit: "편집 영상",
};

export type Idea = { title: string; hint: string };

export function generateIdeas(a: Answers, seed = 0, count = 10): Idea[] {
  const fmtPrefs = a.format?.length ? a.format : ["text"];
  const hints = fmtPrefs.map((f) => FORMAT_HINT[f] ?? "콘텐츠");

  const niches = recommendedCategories(a).flatMap((c) => c.ideas);
  if (niches.length === 0) return [];

  const ideas: Idea[] = [];
  const used = new Set<string>();

  for (
    let i = 0;
    ideas.length < count && i < niches.length * ANGLES.length;
    i++
  ) {
    const niche = niches[i % niches.length];
    const angle = ANGLES[(seed + i) % ANGLES.length];
    const title = angle(niche);
    if (!used.has(title)) {
      // 포맷을 2개 골랐으면 아이디어마다 힌트를 번갈아 표시
      ideas.push({ title, hint: hints[ideas.length % hints.length] });
      used.add(title);
    }
  }
  return ideas.slice(0, count);
}
