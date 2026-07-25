"use client";

import { Answers } from "@/lib/types";
import { recommendPlatforms, roadmapStages } from "@/lib/recommend";

export default function Roadmap({ answers }: { answers: Answers }) {
  const top = recommendPlatforms(answers, 1)[0].platform;
  const stages = roadmapStages(top);

  return (
    <section className="card p-6">
      <h2 className="text-[18px] font-extrabold mb-1">🚀 성장 로드맵</h2>
      <p className="text-[12.5px] text-[var(--color-muted)] mb-5">
        지금 위치에서 다음 단계로. 한 번에 다 하려 하지 말고 한 칸씩 밟아가면 됩니다.
      </p>

      <ol className="relative flex flex-col gap-0">
        {stages.map((s, i) => {
          const isNow = i === 0;
          const last = i === stages.length - 1;
          return (
            <li key={s.n} className="relative flex gap-4 pb-6">
              {/* 연결선 */}
              {!last && (
                <span
                  aria-hidden
                  className="absolute left-[17px] top-9 bottom-0 w-0.5"
                  style={{ background: "var(--color-line)" }}
                />
              )}
              {/* 단계 번호 */}
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-[14px] font-extrabold shrink-0 z-10"
                style={
                  isNow
                    ? { color: "white" }
                    : {
                        background: "var(--color-surface-2)",
                        color: "var(--color-muted)",
                      }
                }
              >
                <span
                  className={isNow ? "brand-gradient w-9 h-9 rounded-full flex items-center justify-center" : ""}
                >
                  {s.n}
                </span>
              </div>

              <div className="flex-1 pt-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-[15px] font-extrabold">
                    {s.n}단계 · {s.title}
                  </h3>
                  {s.tag && (
                    <span className="chip brand-gradient text-white">{s.tag}</span>
                  )}
                </div>
                <p className="text-[12.5px] text-[var(--color-muted)] mt-0.5">
                  {s.desc}
                </p>
                <ul className="flex flex-col gap-1 mt-2">
                  {s.actions.map((a) => (
                    <li
                      key={a}
                      className="flex items-start gap-2 text-[13px]"
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{
                          background: isNow
                            ? "var(--color-blue)"
                            : "var(--color-line)",
                        }}
                      />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
