import { TRUST_POINTS } from "@/lib/content";

export function TrustStrip() {
  return (
    <div className="rounded-2xl dg-glass border border-blue-100/80 px-4 py-3 sm:px-6 sm:py-4 shadow-sm shadow-blue-600/5">
      <ul className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-x-6 sm:gap-y-2 text-xs sm:text-sm text-slate-600">
        {TRUST_POINTS.map((point) => (
          <li key={point} className="flex items-center gap-2">
            <span className="shrink-0 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
              ✓
            </span>
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}
