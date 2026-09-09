import Link from "next/link";
import { TRENDING_SCAMS } from "@/lib/content";

const LEVEL_STYLE: Record<string, string> = {
  Critical: "bg-red-100 text-red-700",
  High: "bg-orange-100 text-orange-700",
  Suspicious: "bg-amber-100 text-amber-800",
};

export function TrendingScams() {
  return (
    <section id="trending" className="scroll-mt-28">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-4 sm:mb-8">
        <div>
          <p className="dg-section-label mb-1.5 sm:mb-2">Stay alert</p>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-slate-50 tracking-tight">
            Trending scams in India
          </h2>
          <p className="mt-1 sm:mt-2 text-sm sm:text-lg text-slate-500 dark:text-slate-400">Check these common patterns before you act</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
        {TRENDING_SCAMS.map((scam) => (
          <Link
            key={scam.title}
            href={scam.tool}
            className="group relative dg-card-solid dg-card-hover dg-accent-bar p-3 pb-7 sm:p-6 sm:pb-6 block overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-indigo-600/0 group-hover:from-blue-600/[0.03] group-hover:to-indigo-600/[0.06] transition-colors pointer-events-none" />
            <div className="flex items-start justify-between gap-2 sm:gap-3">
              <span className="text-lg sm:text-2xl leading-none">{scam.icon}</span>
              <span
                className={`shrink-0 text-[9px] sm:text-[10px] font-bold uppercase px-1.5 sm:px-2 py-0.5 rounded-full ${LEVEL_STYLE[scam.level]}`}
              >
                {scam.level}
              </span>
            </div>
            <h3 className="mt-2 sm:mt-3 text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors leading-snug pr-10 sm:pr-0">
              {scam.title}
            </h3>
            <p className="hidden sm:block mt-1.5 text-sm text-slate-500 leading-relaxed">{scam.desc}</p>
            <p className="hidden sm:block mt-4 text-sm font-semibold text-blue-600">Check now →</p>
            <span className="sm:hidden absolute bottom-2 right-2 rounded-md bg-blue-600 px-1.5 py-0.5 text-[9px] font-bold leading-none text-white shadow-sm group-hover:bg-blue-700">
              Check
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
