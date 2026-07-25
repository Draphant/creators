"use client";

import { useRef, useState } from "react";
import Assessment from "@/components/Assessment";
import ResultPanel from "@/components/ResultPanel";
import Roadmap from "@/components/Roadmap";
import { useAnswers } from "@/lib/storage";
import { isComplete } from "@/lib/recommend";

export default function Page() {
  const { answers, setAnswers } = useAnswers();
  const [submitted, setSubmitted] = useState(false);
  const assessRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) =>
    setTimeout(
      () => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      60
    );

  const handleSubmit = () => {
    setSubmitted(true);
    scrollTo(resultRef);
  };

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
    scrollTo(assessRef);
  };

  return (
    <main className="max-w-[980px] mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
      {/* 히어로 */}
      <header className="text-center pt-4">
        <span className="chip mx-auto">🧭 크리에이터 시작 가이드</span>
        <h1 className="text-[30px] sm:text-[40px] font-extrabold leading-[1.15] mt-3">
          나는 어떤 크리에이터가
          <br />
          <span className="brand-text">될 수 있을까?</span>
        </h1>
        <p className="text-[14px] sm:text-[15px] text-[var(--color-muted)] mt-3 max-w-[600px] mx-auto leading-relaxed">
          &lsquo;뭘 만들지, 어디서 시작할지&rsquo; 막막한 지망생을 위한 3분 자가진단.
          <br className="hidden sm:block" />
          나에게 맞는 <b className="text-[var(--color-ink)]">콘텐츠 주제 · 포맷 · 플랫폼 ·
          업로드 주기</b>와 <b className="text-[var(--color-ink)]">성장 로드맵</b>을 짚어드려요.
        </p>
        <button
          className="btn-primary mt-6"
          onClick={() => scrollTo(assessRef)}
        >
          3분 진단 시작하기 ↓
        </button>
      </header>

      {/* 진단 */}
      <div ref={assessRef} className="scroll-mt-4">
        <Assessment
          answers={answers}
          setAnswers={setAnswers}
          onSubmit={handleSubmit}
        />
      </div>

      {/* 결과 */}
      {submitted && isComplete(answers) && (
        <div ref={resultRef} className="scroll-mt-4 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-[var(--color-muted)]">
              — 진단 결과 —
            </h2>
            <button
              onClick={reset}
              className="text-[13px] font-semibold text-[var(--color-blue-700)] hover:underline"
            >
              ↻ 다시 진단하기
            </button>
          </div>
          <ResultPanel answers={answers} />
          <Roadmap answers={answers} />

          <div className="text-center pt-2">
            <button className="btn-ghost" onClick={reset}>
              ↻ 처음부터 다시 진단하기
            </button>
          </div>
        </div>
      )}

      <footer className="text-center text-[11.5px] text-[var(--color-muted)] py-4 border-t border-[var(--color-line)]">
        크리에이터 시작 가이드 · 진단 결과는 이 브라우저에만 저장돼요 · 참고용 가이드입니다
      </footer>
    </main>
  );
}
