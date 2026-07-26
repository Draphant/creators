import { CreatorType } from "@/lib/creatorType";

export default function CreatorTypeCard({ type }: { type: CreatorType }) {
  return (
    <section className="card p-6 relative overflow-hidden">
      <span
        aria-hidden
        className="brand-gradient absolute inset-x-0 top-0 h-1.5"
      />
      <div className="flex items-center gap-4">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-[34px] shrink-0"
          style={{ background: "var(--color-surface-2)" }}
        >
          {type.emoji}
        </div>
        <div className="min-w-0">
          <p className="text-[12px] font-bold text-[var(--color-muted)]">
            🧬 나의 크리에이터 유형
          </p>
          <h2 className="text-[24px] sm:text-[28px] font-extrabold leading-tight brand-text">
            {type.name}
          </h2>
          <p className="text-[13px] font-semibold text-[var(--color-muted)]">
            {type.tagline}
          </p>
        </div>
      </div>

      <p className="text-[14px] leading-relaxed mt-4">{type.desc}</p>

      <div className="grid sm:grid-cols-2 gap-3 mt-4">
        <div
          className="rounded-xl px-4 py-3"
          style={{ background: "var(--color-surface-2)" }}
        >
          <p className="text-[13px] font-extrabold mb-2">💪 강점</p>
          <ul className="flex flex-col gap-1.5">
            {type.strengths.map((s) => (
              <li key={s} className="flex items-start gap-2 text-[13px]">
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: "var(--color-good)" }}
                />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div
          className="rounded-xl px-4 py-3"
          style={{ background: "var(--color-surface-2)" }}
        >
          <p className="text-[13px] font-extrabold mb-2">⚠️ 조심할 점</p>
          <ul className="flex flex-col gap-1.5">
            {type.watchouts.map((s) => (
              <li key={s} className="flex items-start gap-2 text-[13px]">
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: "var(--color-warn)" }}
                />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
