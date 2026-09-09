"use client";

import { useMemo, useState } from "react";
import { ToolCard } from "@/components/ToolCard";
import { useLocale } from "@/components/LanguageToggle";
import { TOOL_CATEGORY_I18N, TOOL_UI_COPY } from "@/lib/i18n";
import { localizeTool } from "@/lib/tool-i18n";
import {
  TOOL_CATEGORIES,
  TOOLS,
  getToolsByCategory,
  type ToolCategory,
} from "@/lib/api";

function filterTools(tools: typeof TOOLS, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return tools;
  return tools.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.headline.toLowerCase().includes(q) ||
      t.subhead.toLowerCase().includes(q)
  );
}

export function ToolsByCategory() {
  const locale = useLocale();
  const catCopy = TOOL_CATEGORY_I18N[locale];
  const ui = TOOL_UI_COPY[locale];
  const [active, setActive] = useState<ToolCategory>("messages");
  const [search, setSearch] = useState("");

  const counts = useMemo(
    () =>
      Object.fromEntries(
        TOOL_CATEGORIES.map((cat) => [cat.id, getToolsByCategory(cat.id).length])
      ) as Record<ToolCategory, number>,
    []
  );

  const activeCategory = TOOL_CATEGORIES.find((c) => c.id === active)!;
  const visibleTools = useMemo(
    () => filterTools(getToolsByCategory(active), search).map((t) => localizeTool(t, locale)),
    [active, search, locale]
  );

  return (
    <div className="space-y-8">
      {/* Category picker */}
      <div className="dg-card-solid p-4 sm:p-5">
        <p className={`text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 ${locale === "hi" ? "dg-hindi-text" : ""}`}>
          {ui.browseByCategory}
        </p>
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-thin">
          {TOOL_CATEGORIES.map((cat) => {
            const selected = active === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActive(cat.id);
                  setSearch("");
                }}
                className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all border ${
                  selected
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent shadow-md shadow-blue-600/25"
                    : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-white dark:hover:bg-slate-700 hover:border-blue-200 dark:hover:border-blue-700 hover:text-blue-700 dark:hover:text-blue-300"
                }`}
              >
                <span aria-hidden>{cat.icon}</span>
                <span className={locale === "hi" ? "dg-hindi-text" : ""}>{catCopy[cat.id].shortLabel}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                    selected ? "bg-white/20 text-white" : "bg-white dark:bg-slate-700 text-slate-500 dark:text-slate-300 border border-slate-200 dark:border-slate-600"
                  }`}
                >
                  {counts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active category header + search */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/50 text-xl border border-blue-100 dark:border-blue-900/50">
              {activeCategory.icon}
            </span>
            <div>
              <h3 className={`text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-50 ${locale === "hi" ? "dg-hindi-text" : ""}`}>
                {catCopy[activeCategory.id].label}
              </h3>
              <p className={`mt-0.5 text-sm text-slate-500 dark:text-slate-400 ${locale === "hi" ? "dg-hindi-text" : ""}`}>
                {catCopy[activeCategory.id].description}
              </p>
            </div>
          </div>
        </div>
        <label className="relative w-full lg:max-w-xs">
          <span className="sr-only">Search tools in this category</span>
          <svg
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${counts[active]} tools…`}
            className="dg-input py-2.5 pl-10 pr-4 text-sm"
          />
        </label>
      </div>

      {/* Tool grid */}
      {visibleTools.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} compact />
          ))}
        </div>
      ) : (
        <div className="dg-card-solid p-10 text-center">
          <p className="text-3xl mb-3">🔍</p>
          <p className="font-bold text-slate-900 dark:text-slate-100">No tools match your search</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Try a different keyword or pick another category.</p>
          <button
            type="button"
            onClick={() => setSearch("")}
            className="mt-4 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
          >
            Clear search
          </button>
        </div>
      )}

    </div>
  );
}
