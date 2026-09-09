"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const SCROLL_THRESHOLD_MOBILE = 240;
const SCROLL_THRESHOLD_DESKTOP = 400;

function getScrollTop() {
  return (
    window.scrollY ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0
  );
}

function getScrollThreshold() {
  return window.matchMedia("(max-width: 1023px)").matches
    ? SCROLL_THRESHOLD_MOBILE
    : SCROLL_THRESHOLD_DESKTOP;
}

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    function onScroll() {
      setVisible(getScrollTop() > getScrollThreshold());
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!mounted) return null;

  return createPortal(
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed z-[120] flex items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl shadow-blue-600/40 ring-2 ring-white/90 dark:ring-slate-700/90 border border-white/25 transition-all duration-300 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/40 touch-manipulation
        h-14 w-14 right-4 sm:h-12 sm:w-12 sm:right-8
        max-lg:bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))]
        lg:bottom-[calc(2rem+env(safe-area-inset-bottom,0px))]
        ${visible ? "opacity-100 translate-y-0 pointer-events-auto scale-100" : "opacity-0 translate-y-3 pointer-events-none scale-95"}`}
    >
      <svg className="h-6 w-6 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    </button>,
    document.body,
  );
}
