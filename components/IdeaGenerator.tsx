"use client";

import { useState } from "react";
import { Answers } from "@/lib/types";
import { generateIdeas } from "@/lib/ideas";

export default function IdeaGenerator({ answers }: { answers: Answers }) {
  const [seed, setSeed] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const ideas = generateIdeas(answers, seed, 10);

  const copy = async (title: string) => {
    try {
      await navigator.clipboard.writeText(title);
      setCopied(title);
      setTimeout(() => setCopied(null), 1400);
    } catch {
      /* 무시 */
    }
  };

  if (ideas.length === 0) return null;

  return (
    <section className="card p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <h2 className="text-[18px] font-extrabold">✍️ 첫 콘텐츠 아이디어 10</h2>
        <button
          onClick={() => setSeed((s) => s + 1)}
          className="btn-ghost text-[13px]"
          style={{ padding: "8px 14px" }}
        >
          🔄 다른 아이디어
        </button>
      </div>
      <p className="text-[12.5px] text-[var(--color-muted)] mb-4">
        고른 관심사와 포맷으로 <b className="text-[var(--color-ink)]">바로 만들 수 있는</b>{" "}
        주제예요. 마음에 드는 걸 복사해서 시작하세요.
      </p>

      <ol className="flex flex-col gap-2">
        {ideas.map((idea, i) => (
          <li
            key={idea.title}
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 group"
            style={{ background: "var(--color-surface-2)" }}
          >
            <span className="text-[13px] font-extrabold brand-text tabular-nums w-5 shrink-0">
              {i + 1}
            </span>
            <span className="flex-1 text-[13.5px] font-semibold leading-snug">
              {idea.title}
            </span>
            <span className="chip shrink-0 hidden sm:inline-flex">{idea.hint}</span>
            <button
              onClick={() => copy(idea.title)}
              title="제목 복사"
              className="shrink-0 text-[12px] font-bold text-[var(--color-blue-700)] px-2 py-1 rounded-lg hover:bg-white"
            >
              {copied === idea.title ? "✓" : "복사"}
            </button>
          </li>
        ))}
      </ol>

      <p className="text-[11.5px] text-[var(--color-muted)] mt-3">
        💡 이 중 3개만 골라 이번 주에 만들어보세요. 시작이 반입니다.
      </p>
    </section>
  );
}
