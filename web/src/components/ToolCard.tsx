"use client";

import Link from "next/link";
import type { ToolConfig } from "@/lib/api";
import { useLocale } from "@/components/LanguageToggle";
import { TOOL_UI_COPY } from "@/lib/i18n";
import { localizeTool } from "@/lib/tool-i18n";

export function ToolCard({
  tool,
  featured = false,
  compact = false,
}: {
  tool: ToolConfig;
  featured?: boolean;
  compact?: boolean;
}) {
  const locale = useLocale();
  const localized = localizeTool(tool, locale);
  const ui = TOOL_UI_COPY[locale];
  const hi = locale === "hi";

  return (
    <Link
      href={`/check/${tool.slug}`}
      className={`group dg-card dg-card-hover dg-card-glow flex flex-col h-full ${featured ? "ring-2 ring-blue-200/80 shadow-lg shadow-blue-600/10" : ""}`}
    >
      <div className={`flex flex-col h-full ${compact ? "p-5" : "p-6 sm:p-7"}`}>
        <div className="flex items-start justify-between gap-2">
          <div
            className={`flex items-center justify-center rounded-xl bg-gradient-to-br ${tool.accent} shadow-md ring-2 ring-white ${
              compact ? "h-11 w-11 text-xl" : "h-14 w-14 rounded-2xl text-2xl shadow-lg ring-4"
            }`}
          >
            {tool.icon}
          </div>
          {localized.badge && (
            <span className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 shadow-sm">
              {localized.badge}
            </span>
          )}
        </div>
        <h3
          className={`font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors ${
            compact ? "mt-3 text-base" : "mt-5 text-lg"
          } ${hi ? "dg-hindi-text" : ""}`}
        >
          {localized.title}
        </h3>
        <p className={`text-slate-500 dark:text-slate-400 flex-1 leading-relaxed ${compact ? "mt-1.5 text-xs" : "mt-2 text-sm"} ${hi ? "dg-hindi-text" : ""}`}>
          {localized.headline}
        </p>
        <div className={`flex items-center gap-2 font-semibold text-blue-600 ${compact ? "mt-4 text-xs" : "mt-6 text-sm"} ${hi ? "dg-hindi-text" : ""}`}>
          <span className={`flex items-center justify-center rounded-lg bg-blue-50 group-hover:bg-blue-100 group-hover:translate-x-0.5 transition-all ${compact ? "h-6 w-6" : "h-8 w-8"}`}>
            →
          </span>
          {ui.checkFree}
        </div>
      </div>
    </Link>
  );
}
