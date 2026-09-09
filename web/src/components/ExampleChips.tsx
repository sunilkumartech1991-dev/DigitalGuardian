"use client";

import { hasDevanagari, HINDI_TEXT_CLASS } from "@/lib/text";

export function ExampleChips({
  examples,
  onSelect,
}: {
  examples: string[];
  onSelect: (text: string) => void;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500 mb-2">
        Try an example
      </p>
      <div className="flex flex-wrap gap-2">
        {examples.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => onSelect(ex)}
            lang={hasDevanagari(ex) ? "hi" : undefined}
            className={`text-left text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/80 px-3 py-2 text-slate-600 dark:text-slate-300 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-800 dark:hover:text-blue-300 transition-colors max-w-full ${HINDI_TEXT_CLASS}`}
            title={ex}
          >
            {ex.length > 55 ? `${ex.slice(0, 55)}…` : ex}
          </button>
        ))}
      </div>
    </div>
  );
}
