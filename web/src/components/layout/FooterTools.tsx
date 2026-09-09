import Link from "next/link";
import { TOOL_CATEGORIES, getToolsByCategory } from "@/lib/api";

export function FooterTools() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {TOOL_CATEGORIES.map((cat) => {
        const tools = getToolsByCategory(cat.id);
        return (
          <div key={cat.id}>
            <p className="flex items-center gap-2 text-sm font-bold text-white mb-3">
              <span aria-hidden>{cat.icon}</span>
              {cat.shortLabel}
              <span className="text-[10px] font-bold text-slate-500 tabular-nums">({tools.length})</span>
            </p>
            <ul className="space-y-2 text-sm">
              {tools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={`/check/${tool.slug}`}
                    className="text-slate-400 hover:text-white transition-colors line-clamp-1"
                  >
                    {tool.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
