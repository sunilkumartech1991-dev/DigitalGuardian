import Link from "next/link";
import type { CheckResponse } from "@/lib/api";
import { RISK_CONFIG } from "@/lib/api";
import { RiskMeter } from "@/components/ui/RiskMeter";
import { FeedbackBar } from "@/components/FeedbackBar";
import { hasDevanagari } from "@/lib/text";

const LEVEL_LABEL: Record<string, string> = {
  low: "Low Risk",
  suspicious: "Suspicious",
  high: "High Risk",
  critical: "Critical Risk",
};

export function ResultCard({ result, showFeedback = true }: { result: CheckResponse; showFeedback?: boolean }) {
  const config = RISK_CONFIG[result.risk_level];
  const isDanger = result.risk_level === "high" || result.risk_level === "critical";

  return (
    <div className={`dg-animate-in dg-card overflow-hidden border-2 shadow-xl ${config.border} ${isDanger ? "shadow-red-500/10" : "shadow-slate-900/5"}`}>
      {/* Header band */}
      <div className={`px-6 py-5 ${config.bg} border-b ${config.border} relative overflow-hidden`}>
        {isDanger && (
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-transparent to-orange-500/5 pointer-events-none" aria-hidden />
        )}
        <div className="relative flex flex-col sm:flex-row items-center gap-6">
          <RiskMeter score={result.risk_score} level={result.risk_level} />
          <div className={`flex-1 text-center sm:text-left ${config.text}`}>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/60 dark:bg-slate-900/50 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase tracking-wider mb-2 border border-white/50 dark:border-slate-600/50">
              {config.emoji} {config.label}
            </div>
            {result.scam_category && (
              <p className="text-lg sm:text-xl font-bold">{result.scam_category}</p>
            )}
            <p className="mt-2 text-sm opacity-90 leading-relaxed">{result.confidence_note}</p>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {isDanger && (
          <Link
            href="/scam-mode"
            className="flex items-center justify-center gap-2 w-full rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold py-4 transition-colors shadow-lg shadow-red-600/25"
          >
            🚨 On a live scam call? Open Scam Mode
          </Link>
        )}

        {result.extracted_text && (
          <section className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-4">
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
              Text extracted from screenshot
            </h3>
            <p
              className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed dg-hindi-text"
              lang={hasDevanagari(result.extracted_text ?? "") ? "hi" : undefined}
            >
              {result.extracted_text}
            </p>
          </section>
        )}

        {result.detected_signals.length > 0 && (
          <section>
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 dark:bg-slate-700 text-xs">!</span>
              Detected signals
            </h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {result.detected_signals.map((s) => (
                <li
                  key={s}
                  className="flex items-start gap-2 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 px-3 py-2.5 text-sm text-slate-800 dark:text-slate-200 dg-hindi-text"
                >
                  <span className="text-amber-500 shrink-0">✓</span> {s}
                </li>
              ))}
            </ul>
          </section>
        )}

        {result.do_not.length > 0 && (
          <section className={`rounded-xl border-2 ${isDanger ? "border-red-200 dark:border-red-900 bg-red-50/80 dark:bg-red-950/40" : "border-orange-200 dark:border-orange-900 bg-orange-50/50 dark:bg-orange-950/30"} p-5`}>
            <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-wide text-red-700 dark:text-red-400 mb-3">
              🛑 Do NOT
            </h3>
            <ul className="space-y-2">
              {result.do_not.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm sm:text-base font-medium text-red-900 dark:text-red-200">
                  <span className="shrink-0">❌</span> {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100 dark:bg-emerald-900/50 text-xs">✓</span>
            Recommended actions
          </h3>
          <ol className="space-y-2">
            {result.recommended_actions.map((a, i) => (
              <li
                key={a}
                className="flex gap-3 rounded-lg border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800/50 px-4 py-3 text-sm text-slate-800 dark:text-slate-200 dg-hindi-text"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/50 text-xs font-bold text-blue-700 dark:text-blue-300">
                  {i + 1}
                </span>
                {a}
              </li>
            ))}
          </ol>
        </section>

        {result.reporting_links.length > 0 && (
          <section className="flex flex-wrap gap-2 pt-2">
            {result.reporting_links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target={link.url.startsWith("tel:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:border-blue-200 dark:hover:border-blue-700 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
              >
                {link.label} →
              </a>
            ))}
          </section>
        )}

        {result.share_url && (
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              `I checked this with Digital Guardian — ${LEVEL_LABEL[result.risk_level]} (${result.risk_score}/100). Guidance only, not a guarantee. Check yours: ${result.share_url}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold py-3.5 transition-colors shadow-lg shadow-green-600/20"
          >
            <span className="text-xl">💬</span> Share on WhatsApp
          </a>
        )}

        {showFeedback && <FeedbackBar checkId={result.id} />}
      </div>
    </div>
  );
}
