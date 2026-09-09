import Link from "next/link";
import { SUCCESS_STORIES } from "@/lib/content";
import { RISK_CONFIG, type RiskLevel } from "@/lib/api";

export function SuccessStories() {
  return (
    <section id="stories" className="scroll-mt-28">
      <p className="dg-section-label text-center mb-3">Real-world impact</p>
      <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-slate-50 text-center mb-3">
        How checks help before you act
      </h2>
      <p className="text-center text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
        A quick paste takes seconds. Here is what people do when a message, call script, or payment
        request feels wrong.
      </p>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {SUCCESS_STORIES.map((story) => {
          const risk = RISK_CONFIG[story.riskLevel as RiskLevel];
          return (
            <article
              key={story.title}
              className="dg-card-solid dg-card-glow flex flex-col p-6 sm:p-7 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500 opacity-80" />
              <div className="flex items-start justify-between gap-3 mb-4">
                <span className="text-3xl" aria-hidden>
                  {story.icon}
                </span>
                <span
                  className={`shrink-0 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${risk.bg} ${risk.text} ${risk.border}`}
                >
                  {risk.emoji} {risk.label}
                </span>
              </div>
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">{story.persona}</p>
              <h3 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-slate-100 leading-snug">
                {story.title}
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1 dg-hindi-text">
                {story.story}
              </p>
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                  <span aria-hidden>✓</span> {story.outcome}
                </span>
                <Link
                  href={`/check/${story.toolSlug}`}
                  className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
                >
                  {story.toolLabel} →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
