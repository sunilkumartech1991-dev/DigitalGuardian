"use client";

import Link from "next/link";
import { useLocale } from "@/components/LanguageToggle";
import { SCAM_MODE_COPY } from "@/lib/i18n";

export function ScamModePageContent() {
  const locale = useLocale();
  const copy = SCAM_MODE_COPY[locale];
  const hi = locale === "hi";

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-800 via-red-700 to-red-900 text-white">
      <div className="max-w-lg mx-auto px-5 py-10 sm:py-14">
        <p className="text-xs uppercase tracking-widest text-red-200/80 text-center">
          {copy.emergencyLabel}
        </p>
        <h1 className="text-5xl sm:text-6xl font-black text-center mt-4">🚨 {copy.stopTitle}</h1>
        <p className={`text-xl text-center mt-3 text-red-50 ${hi ? "dg-hindi-text" : ""}`}>
          {copy.breathe}
        </p>

        <div className="mt-8 rounded-2xl bg-red-600/40 border border-red-400/30 p-5">
          <p className={`font-bold text-lg ${hi ? "dg-hindi-text" : ""}`}>{copy.digitalArrestTitle}</p>
          <p className={`mt-2 text-red-50/95 text-sm leading-relaxed ${hi ? "dg-hindi-text" : ""}`}>
            {copy.digitalArrestBody}
          </p>
          <p className={`mt-3 text-red-100/90 text-xs leading-relaxed ${hi ? "dg-hindi-text" : ""}`}>
            {copy.remoteAccess}
          </p>
        </div>

        <p className={`font-bold mt-8 text-lg ${hi ? "dg-hindi-text" : ""}`}>{copy.doNotTitle}</p>
        <ul className="mt-3 space-y-2.5">
          {copy.doNotItems.map((item) => (
            <li key={item} className={`flex gap-2 text-lg ${hi ? "dg-hindi-text" : ""}`}>
              <span className="text-red-200 shrink-0">✕</span>
              {item}
            </li>
          ))}
        </ul>

        <p className={`font-bold mt-10 text-lg ${hi ? "dg-hindi-text" : ""}`}>{copy.getHelp}</p>
        <div className="mt-4 space-y-3">
          <a
            href="tel:1930"
            className="flex w-full items-center justify-center rounded-xl bg-white text-red-800 font-bold py-4 shadow-lg hover:bg-red-50 transition-colors"
          >
            📞 {copy.call1930}
          </a>
          <a
            href="https://cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center rounded-xl border-2 border-white/80 py-3.5 font-semibold hover:bg-white/10 transition-colors"
          >
            {copy.reportOnline}
          </a>
        </div>

        <p className={`mt-10 font-bold ${hi ? "dg-hindi-text" : ""}`}>{copy.checkNowTitle}</p>
        <Link
          href="/check/message"
          className={`mt-3 flex w-full items-center justify-center rounded-xl bg-emerald-500 text-white font-bold py-4 hover:bg-emerald-400 transition-colors ${hi ? "dg-hindi-text" : ""}`}
        >
          {copy.checkMessage}
        </Link>
        <Link
          href="/check/government-notice"
          className={`mt-3 flex w-full items-center justify-center rounded-xl border border-white/40 py-3 font-semibold text-red-50 hover:bg-white/10 ${hi ? "dg-hindi-text" : ""}`}
        >
          {copy.checkGov}
        </Link>

        <Link
          href="/"
          className={`mt-8 block text-center text-sm text-red-200 hover:text-white ${hi ? "dg-hindi-text" : ""}`}
        >
          {copy.exitSafe}
        </Link>

        <p className={`mt-6 text-xs text-red-200/90 leading-relaxed text-center ${hi ? "dg-hindi-text" : ""}`}>
          {copy.moneySentNote}
        </p>
      </div>
    </div>
  );
}
