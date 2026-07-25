import { Recommendation } from "@/lib/types";

export default function PlatformCard({
  rec,
  rank,
}: {
  rec: Recommendation;
  rank: number;
}) {
  const { platform: p, score, reasons } = rec;
  const top = rank === 1;

  return (
    <div
      className="card p-5 relative"
      style={
        top
          ? { borderColor: "var(--color-blue)", borderWidth: 2 }
          : undefined
      }
    >
      {top && (
        <span className="absolute -top-2.5 left-4 chip brand-gradient text-white">
          ⭐ 나에게 가장 잘 맞는 플랫폼
        </span>
      )}
      <div className="flex items-start gap-3">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-[24px] shrink-0"
          style={{ background: "var(--color-surface-2)" }}
        >
          {p.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-extrabold text-[var(--color-muted)]">
              {rank}순위
            </span>
            <h3 className="text-[17px] font-extrabold">{p.name}</h3>
          </div>
          <p className="text-[12.5px] text-[var(--color-muted)] leading-snug">
            {p.tagline}
          </p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-[22px] font-extrabold brand-text tabular-nums leading-none">
            {score}
          </div>
          <div className="text-[10px] font-bold text-[var(--color-muted)]">
            매칭점수
          </div>
        </div>
      </div>

      {/* 매칭 바 */}
      <div className="mt-3 h-1.5 rounded-full bg-[var(--color-surface-2)] overflow-hidden">
        <div
          className="h-full brand-gradient"
          style={{ width: `${score}%` }}
        />
      </div>

      {reasons.length > 0 && (
        <ul className="flex flex-wrap gap-1.5 mt-3">
          {reasons.map((r) => (
            <li key={r} className="chip">
              {r}
            </li>
          ))}
        </ul>
      )}

      <dl className="grid grid-cols-2 gap-2 mt-4 text-[12.5px]">
        <div className="rounded-xl px-3 py-2" style={{ background: "var(--color-surface-2)" }}>
          <dt className="text-[11px] text-[var(--color-muted)]">추천 업로드 주기</dt>
          <dd className="font-bold">{p.cadence}</dd>
        </div>
        <div className="rounded-xl px-3 py-2" style={{ background: "var(--color-surface-2)" }}>
          <dt className="text-[11px] text-[var(--color-muted)]">수익화</dt>
          <dd className="font-bold leading-tight">{p.monetize}</dd>
        </div>
      </dl>

      <p className="text-[12px] text-[var(--color-muted)] mt-3">
        👉 {p.goodFit}
      </p>

      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-ghost w-full mt-3 justify-center text-[13px]"
        style={top ? { borderColor: "var(--color-blue)", color: "var(--color-blue-700)" } : undefined}
      >
        {p.name} 시작하러 가기 ↗
      </a>
    </div>
  );
}
