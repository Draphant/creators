"use client";

import { Answers } from "@/lib/types";
import {
  FORMAT_LABEL,
  cadencePlan,
  recommendPlatforms,
  recommendedCategories,
} from "@/lib/recommend";
import PlatformCard from "./PlatformCard";
import CreatorTypeCard from "./CreatorTypeCard";
import IdeaGenerator from "./IdeaGenerator";
import { pickCreatorType } from "@/lib/creatorType";

export default function ResultPanel({ answers }: { answers: Answers }) {
  const fmtPrefs = answers.format?.length ? answers.format : ["text"];
  const fmts = fmtPrefs.map((f) => FORMAT_LABEL[f] ?? FORMAT_LABEL.text);
  const categories = recommendedCategories(answers);
  const recs = recommendPlatforms(answers, 3);
  const top = recs[0].platform;
  const cadence = cadencePlan(answers, top);
  const creatorType = pickCreatorType(answers);

  return (
    <div className="flex flex-col gap-5">
      {/* 나의 크리에이터 유형 */}
      <CreatorTypeCard type={creatorType} />

      {/* 요약 헤드라인 */}
      <section className="card p-6 relative overflow-hidden">
        <span
          aria-hidden
          className="brand-gradient absolute left-0 top-0 bottom-0"
          style={{ width: 6 }}
        />
        <p className="text-[12px] font-bold text-[var(--color-muted)] pl-2">
          🎯 진단 결과
        </p>
        <h2 className="text-[22px] sm:text-[25px] font-extrabold leading-tight pl-2 mt-1">
          <span className="brand-text">
            {fmts.map((f) => `${f.emoji} ${f.label}`).join(" · ")}
          </span>{" "}
          콘텐츠로 시작하는 게 잘 맞아요
        </h2>
        <p className="text-[13.5px] text-[var(--color-muted)] pl-2 mt-1.5">
          아래 추천 플랫폼과 주기대로 시작해서, 성장 로드맵을 한 단계씩 밟아보세요.
        </p>

        {/* 추천 카테고리 */}
        <div className="mt-4 pl-2">
          <p className="text-[13px] font-bold mb-2">✨ 나에게 어울리는 콘텐츠 주제</p>
          <div className="flex flex-col gap-2.5">
            {categories.map((c) => (
              <div
                key={c.value}
                className="rounded-xl px-3.5 py-3"
                style={{ background: "var(--color-surface-2)" }}
              >
                <span className="text-[14px] font-extrabold">{c.label}</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {c.ideas.map((idea) => (
                    <span key={idea} className="chip">
                      {idea}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 플랫폼 추천 */}
      <section>
        <h2 className="text-[18px] font-extrabold mb-1 px-1">
          🧭 추천 플랫폼 TOP 3
        </h2>
        <p className="text-[12.5px] text-[var(--color-muted)] mb-3 px-1">
          당신의 답변으로 계산한 매칭 점수 순이에요.
        </p>
        <div className="grid gap-4 lg:grid-cols-3">
          {recs.map((rec, i) => (
            <PlatformCard key={rec.platform.id} rec={rec} rank={i + 1} />
          ))}
        </div>
      </section>

      {/* 업로드 주기 가이드 */}
      <section className="card p-6">
        <h2 className="text-[18px] font-extrabold mb-1">📅 업로드 주기 가이드</h2>
        <p className="text-[12.5px] text-[var(--color-muted)] mb-4">
          <b className="text-[var(--color-ink)]">{top.name}</b> 기준, 지금 낼 수 있는
          시간에 맞춘 현실적인 주기예요.
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <div>
            <div className="text-[40px] font-extrabold brand-text leading-none tabular-nums">
              주 {cadence.postsPerWeek}회
            </div>
            <p className="text-[12px] text-[var(--color-muted)] mt-1">
              기본 권장: {cadence.base}
            </p>
          </div>
          {/* 주간 시각화 */}
          <div className="flex gap-1.5">
            {["월", "화", "수", "목", "금", "토", "일"].map((d, i) => {
              const on = i < cadence.postsPerWeek;
              return (
                <div key={d} className="flex flex-col items-center gap-1">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[12px] font-bold"
                    style={{
                      background: on
                        ? "var(--color-blue)"
                        : "var(--color-surface-2)",
                      color: on ? "white" : "var(--color-muted)",
                    }}
                  >
                    {on ? "✎" : ""}
                  </div>
                  <span className="text-[10px] text-[var(--color-muted)]">{d}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div
          className="mt-4 rounded-xl px-4 py-3 text-[13px] leading-relaxed"
          style={{ background: "var(--color-surface-2)" }}
        >
          💡 {cadence.tip}
          <br />
          <span className="text-[var(--color-muted)]">
            처음 30개까지는 ‘완벽’보다 ‘완성해서 올리기’에 집중하세요. 꾸준함이 알고리즘을
            이깁니다.
          </span>
        </div>
      </section>

      {/* 첫 콘텐츠 아이디어 생성기 */}
      <IdeaGenerator answers={answers} />
    </div>
  );
}
