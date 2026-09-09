import Link from "next/link";
import { MOBILE_APPS } from "@/lib/content";

export function RateLimitUpsell() {
  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-amber-200/90 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100/80 p-6 sm:p-8 dg-animate-in shadow-lg shadow-amber-600/10">
      <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-amber-300/20 blur-2xl pointer-events-none" aria-hidden />
      <div className="relative flex gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-2xl shadow-md shadow-amber-600/30">
          ⏳
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-lg font-bold text-amber-950">Daily free limit reached</p>
          <p className="mt-2 text-sm text-amber-900/90 leading-relaxed">
            You&apos;ve used all <strong>5 free checks</strong> for today. We limit anonymous use to keep the service fair
            and prevent abuse.
          </p>
        </div>
      </div>
      <ul className="relative mt-5 space-y-2.5 text-sm text-amber-900/85">
        <li className="flex gap-2.5 items-start">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/70 text-sm" aria-hidden>
            ⏰
          </span>
          <span>Your limit resets tomorrow — try again then.</span>
        </li>
        <li className="flex gap-2.5 items-start">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/70 text-sm" aria-hidden>
            📱
          </span>
          <span>Mobile apps (coming soon) will offer free accounts with more checks and history.</span>
        </li>
      </ul>
      <div className="relative mt-6 flex flex-col sm:flex-row gap-3">
        <a
          href={`mailto:${MOBILE_APPS.notifyEmail}?subject=${encodeURIComponent("Early access — more checks")}`}
          className="dg-btn-primary text-center py-3 px-5 text-sm"
        >
          {MOBILE_APPS.notifyCta} Email us
        </a>
        <Link href="/contact" className="dg-btn-secondary text-center py-3 px-5 text-sm bg-white/80">
          Contact support
        </Link>
      </div>
    </div>
  );
}
