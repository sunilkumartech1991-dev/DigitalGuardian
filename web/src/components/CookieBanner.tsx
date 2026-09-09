"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export const COOKIE_CONSENT_KEY = "dg-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  function accept(type: "all" | "essential") {
    localStorage.setItem(COOKIE_CONSENT_KEY, type);
    setVisible(false);
  }

  if (!mounted || !visible) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
      role="presentation"
    >
      <div
        className="absolute inset-0 bg-slate-900/65 backdrop-blur-sm"
        aria-hidden
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-dialog-title"
        aria-describedby="cookie-dialog-desc"
        className="relative w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl shadow-slate-900/25 dg-animate-in overflow-hidden"
      >
        <div className="h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600" />

        <div className="p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-2xl shadow-lg shadow-blue-600/25"
              aria-hidden
            >
              🍪
            </span>
            <div>
              <h2 id="cookie-dialog-title" className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
                Cookie preferences
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 font-medium">
                We need your consent to continue
              </p>
            </div>
          </div>

          <div id="cookie-dialog-desc" className="mt-5 space-y-4 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              Digital Guardian uses cookies and local storage to run free safety checks securely,
              remember your choices, and protect against abuse. We do not sell your data.
            </p>

            <ul className="space-y-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 p-4 text-slate-700 dark:text-slate-200">
              <li className="flex gap-2">
                <span className="text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden>✓</span>
                <span>
                  <strong className="text-slate-900 dark:text-slate-100">Essential</strong> — security, rate limits, and saving this consent choice
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-slate-400 shrink-0" aria-hidden>○</span>
                <span>
                  <strong className="text-slate-900 dark:text-slate-100">Analytics</strong> — not used today; we will ask again before enabling
                </span>
              </li>
            </ul>

            <p>
              Read our full{" "}
              <Link
                href="/cookies"
                className="font-semibold text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-800 dark:hover:text-blue-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                Cookie Policy
              </Link>
              {" "}and{" "}
              <Link
                href="/privacy"
                className="font-semibold text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-800 dark:hover:text-blue-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <div className="mt-6 flex flex-col-reverse sm:flex-col gap-3">
            <button
              type="button"
              onClick={() => accept("all")}
              className="dg-btn-primary w-full py-3.5 text-base font-bold"
            >
              Accept all cookies
            </button>
            <button
              type="button"
              onClick={() => accept("essential")}
              className="w-full rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 py-3.5 text-base font-semibold text-slate-800 dark:text-slate-100 transition-colors hover:border-slate-300 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700 min-h-[44px]"
            >
              Essential cookies only
            </button>
          </div>

          <p className="mt-4 text-center text-xs text-slate-400 dark:text-slate-500">
            By continuing, you agree to our use of cookies as described above.
          </p>
        </div>
      </div>
    </div>
  );
}
