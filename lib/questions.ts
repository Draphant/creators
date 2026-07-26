import { Question } from "./types";

// 자가진단 질문 — 메타인지를 돕는 6개 질문
export const QUESTIONS: Question[] = [
  {
    id: "interests",
    title: "어떤 주제에 관심이 가나요?",
    subtitle: "최대 3개까지 — 끌리는 것, 남한테 말할 때 신나는 걸 골라보세요.",
    multi: true,
    max: 3,
    options: [
      { value: "daily", label: "일상·브이로그", emoji: "🌿" },
      { value: "travel", label: "여행", emoji: "✈️" },
      { value: "food", label: "맛집·요리", emoji: "🍜" },
      { value: "beauty", label: "뷰티·패션", emoji: "💄" },
      { value: "tech", label: "IT·테크·AI", emoji: "💻" },
      { value: "money", label: "재테크·경제·부동산", emoji: "📈" },
      { value: "growth", label: "자기계발·지식", emoji: "📚" },
      { value: "health", label: "운동·건강", emoji: "💪" },
      { value: "game", label: "게임", emoji: "🎮" },
      { value: "pet", label: "반려동물", emoji: "🐶" },
      { value: "parenting", label: "육아·가족", emoji: "👶" },
      { value: "culture", label: "영화·책·문화", emoji: "🎬" },
    ],
  },
  {
    id: "format",
    title: "콘텐츠를 만든다면, 어떤 방식이 제일 편해요?",
    subtitle: "가장 나다운 표현 방식으로, 최대 2개까지.",
    multi: true,
    max: 2,
    options: [
      { value: "text", label: "글로 차분히 정리하는 게 좋다", emoji: "✍️" },
      { value: "talk", label: "말로 설명하는 게 좋다", emoji: "🎤" },
      { value: "photo", label: "사진·이미지로 보여주는 게 좋다", emoji: "📸" },
      { value: "short", label: "짧고 임팩트 있게 (숏폼)", emoji: "⚡" },
      { value: "edit", label: "영상 촬영·편집이 재밌다", emoji: "🎬" },
    ],
  },
  {
    id: "face",
    title: "얼굴이나 목소리 노출은 어때요?",
    subtitle: "부담되는 걸 억지로 할 필요는 없어요.",
    multi: false,
    options: [
      { value: "face_ok", label: "얼굴 노출 괜찮다", emoji: "😎" },
      { value: "voice_ok", label: "목소리까진 OK (얼굴은 X)", emoji: "🎧" },
      { value: "faceless", label: "얼굴·목소리 다 부담된다", emoji: "🙈" },
    ],
  },
  {
    id: "time",
    title: "일주일에 콘텐츠에 쓸 수 있는 시간은?",
    subtitle: "지금 현실적으로 낼 수 있는 만큼.",
    multi: false,
    options: [
      { value: "t_low", label: "주 2시간 이하", emoji: "⏱️" },
      { value: "t_mid", label: "주 3~5시간", emoji: "🕒" },
      { value: "t_high", label: "주 6~10시간", emoji: "🕘" },
      { value: "t_max", label: "주 10시간 이상", emoji: "🔥" },
    ],
  },
  {
    id: "goal",
    title: "콘텐츠로 이루고 싶은 건?",
    subtitle: "가장 큰 동기로, 최대 2개까지.",
    multi: true,
    max: 2,
    options: [
      { value: "money", label: "수익화 (부수입·전업)", emoji: "💰" },
      { value: "brand", label: "전문성·퍼스널 브랜딩", emoji: "🏅" },
      { value: "record", label: "기록·취미로 꾸준히", emoji: "📓" },
      { value: "connect", label: "사람들과 소통·커뮤니티", emoji: "🤝" },
      { value: "influence", label: "영향력·빠른 성장", emoji: "🚀" },
    ],
  },
  {
    id: "consistency",
    title: "나의 지속 스타일은?",
    subtitle: "솔직하게 — 이게 주기 설계의 핵심이에요.",
    multi: false,
    options: [
      { value: "daily", label: "매일 조금씩 쌓는 편", emoji: "🐜" },
      { value: "burst", label: "몰아서 가끔 하는 편", emoji: "🌊" },
      { value: "quality", label: "완성도 중시, 천천히", emoji: "🎯" },
    ],
  },
];

// 관심분야 -> 구체적인 니치 아이디어
export const NICHE_IDEAS: Record<string, string[]> = {
  daily: ["결혼·신혼 일상", "자취·살림 팁", "직장인 데일리 루틴"],
  travel: ["국내 여행 코스", "여행 준비물·꿀팁", "한 달 살기 기록"],
  food: ["동네 맛집 리뷰", "자취 요리 레시피", "카페 탐방"],
  beauty: ["데일리 메이크업", "제품 솔직 리뷰", "퍼스널컬러·코디"],
  tech: ["앱·서비스 리뷰", "AI 활용법", "생산성 도구 세팅"],
  money: ["소액 재테크", "부동산·청약 정보", "앱테크·절약 꿀팁"],
  growth: ["책 요약·리뷰", "나만의 공부법", "회고·동기부여"],
  health: ["홈트 루틴", "식단·다이어트 기록", "러닝·등산 기록"],
  game: ["게임 공략·팁", "신작 리뷰", "플레이 하이라이트"],
  pet: ["반려동물 일상", "용품 솔직 리뷰", "훈련·건강 팁"],
  parenting: ["육아 정보·꿀템", "아이와 갈 만한 곳", "교육·놀이 아이디어"],
  culture: ["영화·드라마 리뷰", "인생책 추천", "전시·공연 후기"],
};

export const INTEREST_LABEL: Record<string, string> = Object.fromEntries(
  QUESTIONS[0].options.map((o) => [o.value, o.label])
);
