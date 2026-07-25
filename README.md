# 크리에이터 시작 가이드 🧭

> 크리에이터를 꿈꾸는 사람을 위한 **3분 자가진단**.
> 나에게 맞는 **콘텐츠 주제 · 포맷 · 플랫폼 · 업로드 주기**와 **성장 로드맵**을 한 번에 짚어줍니다.

'크리에이터는 되고 싶은데 뭘 만들지, 어디서 시작할지' 막막한 지망생이
자신에게 맞는 시작점을 찾도록 돕는 대시보드예요. Next.js로 만들어 Vercel에 배포합니다.
**API 키·서버·데이터베이스가 필요 없습니다.**

## 무엇을 하나요

1. **자가진단 (6문항)** — 관심 주제 · 표현 방식 · 얼굴 노출 · 가용 시간 · 목표 · 지속 스타일
2. **맞춤 결과**
   - 어울리는 **콘텐츠 주제**(구체 니치 아이디어 포함)
   - **추천 포맷**(글 / 영상 / 사진 / 숏폼 …)
   - **플랫폼 TOP 3** — 매칭 점수 + 이유 + 수익화 방식 + 추천 주기
   - **업로드 주기 가이드** — 지금 낼 수 있는 시간에 맞춘 현실적 주기
   - **성장 로드맵** — 세팅 → 축적 → 성장 → 수익화 → 확장 5단계

추천은 **규칙 기반 엔진**([lib/recommend.ts](lib/recommend.ts))으로 계산합니다.
질문·플랫폼·점수 로직은 `lib/` 폴더에서 자유롭게 수정할 수 있어요.

## 🚀 Vercel 배포

1. 이 폴더를 GitHub 저장소 [`Draphant/creators`](https://github.com/Draphant/creators)에 푸시
2. [vercel.com/new](https://vercel.com/new) → GitHub 로그인 → `creators` **Import**
3. 설정 없이 **Deploy** (Next.js 자동 감지, 환경변수 불필요)
4. 이후 `git push`할 때마다 자동 재배포

## 💻 로컬 실행

```bash
npm install
npm run dev   # http://localhost:3000
```

## 🔧 내용 수정

- 진단 질문 → [lib/questions.ts](lib/questions.ts)
- 플랫폼 데이터 → [lib/platforms.ts](lib/platforms.ts)
- 추천 점수 로직 → [lib/recommend.ts](lib/recommend.ts)
- 색상·디자인 → [app/globals.css](app/globals.css)

## 🛠 기술 스택

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Vercel
