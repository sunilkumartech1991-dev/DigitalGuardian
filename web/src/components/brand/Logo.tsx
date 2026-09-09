import Link from "next/link";
import { LogoMark } from "@/components/brand/LogoMark";
import { COMPANY_BYLINE, PRODUCT_NAME } from "@/lib/content";

type LogoProps = {
  href?: string;
  /** sm = footer, md = default, header = compact bar with full brand, lg = hero/marketing */
  size?: "sm" | "md" | "header" | "lg";
  showTagline?: boolean;
  showCompanyByline?: boolean;
  className?: string;
  onClick?: () => void;
};

export function Logo({
  href = "/",
  size = "md",
  showTagline = true,
  showCompanyByline = false,
  className = "",
  onClick,
}: LogoProps) {
  const isHeader = size === "header";

  const markFrame =
    size === "sm"
      ? "h-9 w-9 rounded-xl"
      : isHeader
        ? "h-9 w-9 rounded-xl shadow-md shadow-blue-600/20"
      : size === "lg"
        ? "h-14 w-14 lg:h-16 lg:w-16 rounded-2xl"
        : "h-11 w-11 sm:h-12 sm:w-12 lg:h-14 lg:w-14 rounded-2xl";

  const titleClass =
    size === "sm"
      ? "text-base"
      : isHeader
        ? "text-sm font-bold tracking-tight"
      : size === "lg"
        ? "text-xl sm:text-2xl"
        : "text-base sm:text-lg lg:text-xl";

  const subClass =
    isHeader
      ? "text-[10px] mt-0.5 leading-snug text-slate-500 dark:text-slate-400 font-normal"
      : size === "sm"
        ? "text-[11px] mt-1"
        : "text-[11px] sm:text-xs mt-1 sm:mt-1.5 tracking-wide";

  const content = (
    <>
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden ${markFrame} ${
          isHeader ? "ring-2 ring-white dark:ring-slate-900" : "shadow-lg shadow-blue-600/30 ring-[3px] ring-white dark:ring-slate-900"
        } transition-all duration-200 group-hover:shadow-blue-600/45 ${isHeader ? "" : "group-hover:scale-[1.03]"}`}
      >
        <LogoMark title={false} className="h-full w-full" />
      </span>
      <div className="min-w-0 flex-1">
        <span
          className={`block font-black text-slate-900 dark:text-slate-100 tracking-tight leading-none group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors ${titleClass}`}
        >
          {PRODUCT_NAME}
        </span>
        {showTagline && (
          <p className={`text-slate-600 dark:text-slate-300 leading-snug font-medium ${subClass}`}>
            India&apos;s scam checker
          </p>
        )}
        {showCompanyByline && (
          <p
            className={`text-slate-600 dark:text-slate-300 font-medium ${subClass}${
              isHeader ? " dg-logo-byline" : ""
            }`}
            title={isHeader ? COMPANY_BYLINE : undefined}
          >
            {COMPANY_BYLINE}
          </p>
        )}
      </div>
    </>
  );

  const rootClass = `flex items-center gap-2 group min-w-0 max-w-full ${className}`;

  if (href) {
    return (
      <Link href={href} className={rootClass} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return <div className={rootClass}>{content}</div>;
}
