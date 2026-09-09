"use client";

import { useEffect, useState } from "react";
import { HERO_EXAMPLE_RESULTS } from "@/lib/content";

const INTERVAL_MS = 4500;

function ExampleCard({
  example,
  compact = false,
}: {
  example: (typeof HERO_EXAMPLE_RESULTS)[number];
  compact?: boolean;
}) {
  return (
    <article className={`dg-card-solid dg-card-glow space-y-3 shadow-xl shadow-blue-600/10 ring-1 ring-blue-100/50 ${compact ? "p-4 space-y-2.5" : "p-5 sm:p-6 space-y-3.5"}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-slate-500 truncate">
          {example.label}
        </span>
        <span className={`shrink-0 rounded-full text-[10px] font-bold px-2.5 py-0.5 ${example.badge}`}>
          {example.level}
        </span>
      </div>

      <div className={`rounded-xl border font-medium leading-snug ${example.snippetBox} ${compact ? "p-3 text-xs" : "p-3.5 text-sm"}`}>
        {example.snippet}
      </div>

      <div className="grid grid-cols-2 gap-2.5 text-center">
        <div className={`rounded-xl bg-slate-50 ${compact ? "p-2.5" : "p-3"}`}>
          <p className={`font-black ${example.scoreColor} ${compact ? "text-xl" : "text-2xl sm:text-3xl"}`}>
            {example.score}
          </p>
          <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">Risk score</p>
        </div>
        <div className={`rounded-xl bg-slate-50 text-left text-slate-700 ${compact ? "p-2.5 text-[10px] space-y-0.5" : "p-3 text-[11px] sm:text-xs space-y-1"}`}>
          {example.signals.map((signal) => (
            <p key={signal} className="leading-tight">
              ✓ {signal}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}

export function HeroExampleCarousel({ compact = false }: { compact?: boolean }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % HERO_EXAMPLE_RESULTS.length);
        setVisible(true);
      }, 220);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const example = HERO_EXAMPLE_RESULTS[index];

  return (
    <div className="relative">
      <div className="absolute -inset-4 hidden xl:block bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-3xl blur-2xl" aria-hidden />

      <div className="relative">
        <div className="flex items-center justify-between gap-3 mb-3 px-0.5">
          <p className={`font-semibold text-slate-600 ${compact ? "text-xs" : "text-sm"}`}>Example results</p>
          <p className="text-[10px] sm:text-xs font-medium text-slate-400 tabular-nums">
            {index + 1} / {HERO_EXAMPLE_RESULTS.length}
          </p>
        </div>

        <div
          className={`transition-all duration-300 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`}
          aria-live="polite"
          aria-atomic="true"
        >
          <ExampleCard example={example} compact={compact} />
        </div>

        <div className="mt-3 flex justify-center gap-1.5" role="tablist" aria-label="Example result pages">
          {HERO_EXAMPLE_RESULTS.map((item, i) => (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${item.label} example`}
              onClick={() => {
                setVisible(false);
                setTimeout(() => {
                  setIndex(i);
                  setVisible(true);
                }, 220);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-5 bg-blue-600" : "w-1.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>

        <p className={`mt-2.5 text-slate-400 text-center ${compact ? "text-[10px]" : "text-[11px]"}`}>
          Illustrative examples — rule-based analysis, not real user data
        </p>
      </div>
    </div>
  );
}
