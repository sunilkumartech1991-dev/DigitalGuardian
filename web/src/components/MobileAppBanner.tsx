import Link from "next/link";
import { MOBILE_APPS, PRODUCT_NAME } from "@/lib/content";
import { SITE_CONTAINER } from "@/lib/layout";
import { IconMobileApps } from "@/components/icons/NavIcons";

export function MobileAppBanner() {
  return (
    <div className="relative overflow-hidden border-b border-indigo-200/60 bg-gradient-to-r from-indigo-600 via-blue-600 to-blue-700 text-white">
      <div className={`relative ${SITE_CONTAINER} py-2.5 sm:py-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <p className="flex items-center gap-2 text-xs sm:text-sm font-semibold leading-snug min-w-0 flex-1">
            <IconMobileApps className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
            <span className="min-w-0 line-clamp-2 sm:line-clamp-none">
              {PRODUCT_NAME} app — {MOBILE_APPS.platforms.map((p) => p.name).join(" & ")} · {MOBILE_APPS.status}
            </span>
          </p>
          <Link
            href="/#mobile-apps"
            className="inline-flex shrink-0 items-center rounded-lg bg-white text-blue-700 px-3 py-1.5 text-xs font-bold hover:bg-blue-50 transition-colors"
          >
            Learn more →
          </Link>
        </div>
      </div>
    </div>
  );
}
