"use client";

import Link from "next/link";
import { useLocale } from "@/components/LanguageToggle";
import { FAQ_SECTIONS, faqSlug } from "@/lib/content";
import { FAQ_HEADING } from "@/lib/i18n";

export function HomeFaq() {
  const locale = useLocale();
  const heading = FAQ_HEADING[locale];

  return (
    <section id="faq" className="scroll-mt-28">
      <p className="dg-section-label text-center mb-3">Got questions?</p>
      <h2
        className={`text-3xl sm:text-4xl font-black text-slate-900 dark:text-slate-50 text-center mb-4 ${locale === "hi" ? "dg-hindi-text" : ""}`}
      >
        {heading.title}
      </h2>
      <p
        className={`text-center text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-12 ${locale === "hi" ? "dg-hindi-text" : ""}`}
      >
        {heading.sub}
      </p>

      <div className="space-y-12 lg:space-y-14">
        {FAQ_SECTIONS.map((section) => (
          <div key={section.title}>
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 mb-5 pb-2 border-b-2 border-blue-100 dark:border-blue-900/60 inline-block">
              {section.title}
            </h3>
            <div className="grid gap-4 lg:grid-cols-2">
              {section.items.map((item) => (
                <details
                  key={item.q}
                  className="group dg-card-solid p-5 sm:p-6 open:ring-2 open:ring-blue-100 dark:open:ring-blue-900/50 transition-shadow"
                >
                  <summary className="cursor-pointer list-none font-bold text-slate-900 dark:text-slate-100 flex items-start justify-between gap-3 text-[15px] leading-snug">
                    <span>{item.q}</span>
                    <span className="shrink-0 text-blue-500 dark:text-blue-400 text-lg group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-slate-600 dark:text-slate-300 text-sm leading-relaxed dg-hindi-text">
                    {item.a}
                  </p>
                  <Link
                    href={`/faq/${faqSlug(item.q)}`}
                    className="mt-3 inline-block text-xs font-semibold text-blue-600 hover:underline"
                  >
                    Read full page →
                  </Link>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
