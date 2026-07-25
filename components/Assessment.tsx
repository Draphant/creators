"use client";

import { QUESTIONS } from "@/lib/questions";
import { Answers } from "@/lib/types";
import { isComplete } from "@/lib/recommend";

export default function Assessment({
  answers,
  setAnswers,
  onSubmit,
}: {
  answers: Answers;
  setAnswers: React.Dispatch<React.SetStateAction<Answers>>;
  onSubmit: () => void;
}) {
  const toggle = (qid: string, value: string, multi: boolean, max?: number) => {
    setAnswers((prev) => {
      const cur = prev[qid] ?? [];
      if (!multi) return { ...prev, [qid]: [value] };
      if (cur.includes(value))
        return { ...prev, [qid]: cur.filter((v) => v !== value) };
      if (max && cur.length >= max) return prev; // 최대 초과 방지
      return { ...prev, [qid]: [...cur, value] };
    });
  };

  const answeredCount = QUESTIONS.filter(
    (q) => (answers[q.id]?.length ?? 0) > 0
  ).length;
  const complete = isComplete(answers);

  return (
    <div className="flex flex-col gap-4">
      {/* 진행률 */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 rounded-full bg-[var(--color-surface-2)] overflow-hidden">
          <div
            className="h-full brand-gradient transition-all"
            style={{ width: `${(answeredCount / QUESTIONS.length) * 100}%` }}
          />
        </div>
        <span className="text-[12px] font-bold text-[var(--color-muted)] tabular-nums">
          {answeredCount}/{QUESTIONS.length}
        </span>
      </div>

      {QUESTIONS.map((q, i) => {
        const cur = answers[q.id] ?? [];
        return (
          <section key={q.id} className="card p-5">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-[13px] font-extrabold brand-text">
                Q{i + 1}
              </span>
              <h3 className="text-[16px] font-extrabold">{q.title}</h3>
            </div>
            {q.subtitle && (
              <p className="text-[12.5px] text-[var(--color-muted)] mb-3">
                {q.subtitle}
                {q.multi && q.max ? ` (${cur.length}/${q.max})` : ""}
              </p>
            )}
            <div
              className={
                q.id === "interests"
                  ? "grid grid-cols-2 sm:grid-cols-3 gap-2"
                  : "grid grid-cols-1 sm:grid-cols-2 gap-2"
              }
            >
              {q.options.map((o) => {
                const on = cur.includes(o.value);
                const atMax = !!(
                  q.multi &&
                  q.max &&
                  cur.length >= q.max &&
                  !on
                );
                return (
                  <button
                    key={o.value}
                    className="opt"
                    data-on={on}
                    disabled={atMax}
                    style={atMax ? { opacity: 0.4, cursor: "not-allowed" } : undefined}
                    onClick={() => toggle(q.id, o.value, q.multi, q.max)}
                  >
                    <span className="opt-emoji">{o.emoji}</span>
                    <span className="flex-1">{o.label}</span>
                    <span className="opt-check">{on ? "✓" : ""}</span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      <div className="flex flex-col items-center gap-2 pt-1">
        <button
          className="btn-primary w-full sm:w-auto"
          disabled={!complete}
          onClick={onSubmit}
        >
          내 결과 보기 →
        </button>
        {!complete && (
          <p className="text-[12px] text-[var(--color-muted)]">
            모든 질문에 답하면 맞춤 결과가 나와요.
          </p>
        )}
      </div>
    </div>
  );
}
