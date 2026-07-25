// 콘텐츠 포맷
export type Format =
  | "text"
  | "longvideo"
  | "shortvideo"
  | "photo"
  | "audio"
  | "newsletter";

export type Goal = "money" | "brand" | "record" | "connect" | "influence";

export type QuestionOption = {
  value: string;
  label: string;
  emoji: string;
  desc?: string;
};

export type Question = {
  id: string;
  title: string;
  subtitle?: string;
  multi: boolean;
  max?: number; // multi일 때 최대 선택 수
  options: QuestionOption[];
};

// 질문 id -> 선택한 값들
export type Answers = Record<string, string[]>;

export type Platform = {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  formats: Format[];
  faceExposure: "none" | "optional" | "voice";
  effort: 1 | 2 | 3; // 콘텐츠 1개 제작 부담
  growthSpeed: 1 | 2 | 3; // 성장 속도(3=빠름)
  monetize: string; // 수익화 방식 설명
  goalFit: Record<Goal, 1 | 2 | 3>;
  cadence: string; // 추천 업로드 주기(문구)
  postsPerWeek: number; // 주당 추천 발행 수(기준)
  goodFit: string; // 이런 사람에게 잘 맞아요
  url: string;
};

export type Recommendation = {
  platform: Platform;
  score: number; // 0~100
  reasons: string[];
};
