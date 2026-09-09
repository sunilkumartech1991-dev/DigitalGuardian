import Link from "next/link";
import type { ToolConfig } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getToolPageDetails, getRelatedTools } from "@/lib/tool-details";
import { localizeTool } from "@/lib/tool-i18n";

export function ToolPageSidebar({ tool, locale = "en" }: { tool: ToolConfig; locale?: Locale }) {
  const related = getRelatedTools(getToolPageDetails(tool).relatedSlugs).map((t) =>
    localizeTool(t, locale)
  );

  if (related.length === 0) return null;

  return (
    <aside className="lg:col-span-4">
      <div className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
        <nav className="dg-card-solid p-6">
          <p className="dg-section-label mb-3">Related tools</p>
          <ul className="space-y-1">
            {related.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/check/${t.slug}`}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span aria-hidden>{t.icon}</span>
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}

export function ToolPageContent({ tool, locale = "en" }: { tool: ToolConfig; locale?: Locale }) {
  const d = getToolPageDetails(tool);
  const hi = locale === "hi";

  return (
    <section className="space-y-6 dg-animate-in">
      <div className="dg-card-solid p-6 sm:p-8">
        <p className={`dg-section-label mb-2 ${hi ? "dg-hindi-text" : ""}`}>
          {locale === "hi" ? "इस स्कैम प्रकार के बारे में" : "About this scam type"}
        </p>
        <h2 className={`text-xl font-black text-slate-900 dark:text-slate-100 mb-3 ${hi ? "dg-hindi-text" : ""}`}>
          {tool.title}
        </h2>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{d.about}</p>
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          <strong className="text-slate-700 dark:text-slate-200">Who is targeted:</strong> {d.whoIsTargeted}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="dg-card-solid p-6 sm:p-8">
          <p className="dg-section-label mb-4 text-amber-700 dark:text-amber-400">Warning signs</p>
          <ul className="space-y-3">
            {d.redFlags.map((flag) => (
              <li key={flag} className="flex gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="shrink-0 text-amber-500 dark:text-amber-400 font-bold">!</span>
                {flag}
              </li>
            ))}
          </ul>
        </div>

        <div className="dg-card-solid p-6 sm:p-8">
          <p className="dg-section-label mb-4 text-emerald-700 dark:text-emerald-400">What to do</p>
          <ol className="space-y-3">
            {d.safeSteps.map((step, i) => (
              <li key={step} className="flex gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="shrink-0 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {hi && tool.education.length > 0 && (
        <div className="dg-card-solid p-6 sm:p-8">
          <p className="dg-section-label mb-4 dg-hindi-text">सुरक्षा सुझाव</p>
          <ul className="space-y-3">
            {tool.education.map((tip) => (
              <li key={tip} className="flex gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed dg-hindi-text">
                <span className="shrink-0 text-blue-500 font-bold">•</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="dg-card-solid p-6 sm:p-8 border-slate-200 dark:border-slate-700">
        <p className="dg-section-label mb-3">How this check works</p>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{d.limits}</p>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          See{" "}
          <Link href="/#faq" className="font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
            FAQ
          </Link>{" "}
          for how checks work and what we never collect.
        </p>
      </div>

      <div className="dg-card-solid p-6 sm:p-8 border-amber-100 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/30">
        <p className="text-sm font-bold text-amber-900 dark:text-amber-100">If you were scammed</p>
        <p className="mt-2 text-sm text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
          Report at{" "}
          <Link href="/contact" className="font-semibold underline hover:text-amber-950 dark:hover:text-amber-100">
            Contact
          </Link>{" "}
          for helpline links, or read reporting steps in our{" "}
          <Link href="/#faq" className="font-semibold underline hover:text-amber-950 dark:hover:text-amber-100">
            FAQ
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
