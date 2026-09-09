"use client";

import Link from "next/link";
import { useLocale } from "@/components/LanguageToggle";
import { HOME_COPY } from "@/lib/i18n";
import { NavIcon } from "@/components/icons/NavIcons";

export function HomeHeroI18n({
  toolCount,
  portalGoal,
}: {
  toolCount: number;
  portalGoal: string;
}) {
  const locale = useLocale();
  const copy = HOME_COPY[locale];

  return (
    <>
      <div className="inline-flex items-center gap-2 rounded-full dg-hero-badge px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-blue-700 mb-5 sm:mb-6 max-w-full">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
        </span>
        <span className={`leading-snug ${locale === "hi" ? "dg-hindi-text" : ""}`}>
          {copy.badge(toolCount)}
        </span>
      </div>
      <h1
        className={`text-[1.625rem] min-[400px]:text-[1.75rem] sm:text-5xl xl:text-[3.25rem] font-black text-slate-900 dark:text-slate-50 tracking-tight leading-[1.15] sm:leading-[1.08] text-pretty ${locale === "hi" ? "dg-hindi-text" : ""}`}
      >
        <span className="block">{copy.h1a}</span>
        <span className="dg-gradient-text block">{copy.h1b}</span>
      </h1>
      <p className="mt-4 text-base sm:text-lg font-semibold text-blue-800 dark:text-blue-300 leading-snug max-w-xl">
        {portalGoal}
      </p>
      <p
        className={`mt-4 text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl ${locale === "hi" ? "dg-hindi-text" : ""}`}
      >
        {copy.sub}
      </p>
      <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-2.5">
        <Link
          href="/check/message"
          className={`dg-btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg shadow-md ${locale === "hi" ? "dg-hindi-text" : ""}`}
        >
          <NavIcon id="check-now" className="h-4 w-4" />
          {copy.ctaMessage}
        </Link>
        <Link
          href="/scam-mode"
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 ${locale === "hi" ? "dg-hindi-text" : ""}`}
        >
          <NavIcon id="scam-mode" className="h-4 w-4" />
          {copy.ctaScamMode}
        </Link>
        <Link
          href="/check/government-notice"
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-red-200/80 text-red-700 bg-white hover:bg-red-50 dark:bg-slate-900 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-950/30 ${locale === "hi" ? "dg-hindi-text" : ""}`}
        >
          <NavIcon id="digital-arrest" className="h-4 w-4" />
          {copy.ctaGov}
        </Link>
        <Link
          href="/#tools"
          className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-medium text-blue-600 hover:text-blue-800 ${locale === "hi" ? "dg-hindi-text" : ""}`}
        >
          {copy.ctaBrowse(toolCount)}
        </Link>
      </div>
    </>
  );
}
