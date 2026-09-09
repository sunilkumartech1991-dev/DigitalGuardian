"use client";

import { useEffect, useState } from "react";
import { getLocaleFromStorage, LOCALE_STORAGE_KEY, type Locale } from "@/lib/i18n";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    setLocale(getLocaleFromStorage());
  }, []);

  function toggle() {
    const next: Locale = locale === "en" ? "hi" : "en";
    localStorage.setItem(LOCALE_STORAGE_KEY, next);
    setLocale(next);
    window.dispatchEvent(new CustomEvent("dg-locale-change", { detail: next }));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-600 px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 ${className}`}
      aria-label={locale === "en" ? "Switch to Hindi" : "Switch to English"}
    >
      {locale === "en" ? "हिं" : "EN"}
    </button>
  );
}

export function useLocale(): Locale {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    setLocale(getLocaleFromStorage());
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<Locale>).detail;
      if (detail) setLocale(detail);
    };
    window.addEventListener("dg-locale-change", handler);
    return () => window.removeEventListener("dg-locale-change", handler);
  }, []);

  return locale;
}
