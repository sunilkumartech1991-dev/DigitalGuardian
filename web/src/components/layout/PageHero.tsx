import Link from "next/link";
import { PageContainer } from "./PageContainer";

interface PageHeroProps {
  breadcrumb?: { label: string; href?: string }[];
  title: string;
  description?: string;
  meta?: string;
  icon?: string;
  accent?: string;
  badge?: string;
  children?: React.ReactNode;
}

export function PageHero({
  breadcrumb,
  title,
  description,
  meta,
  icon,
  accent = "from-blue-500 to-indigo-600",
  badge,
  children,
}: PageHeroProps) {
  return (
    <section className="dg-hero-bg relative overflow-hidden border-b border-slate-200/60 dark:border-slate-800/80">
      <div className="dg-hero-orbs" aria-hidden />
      <div className="dg-hero-grid" aria-hidden />
      <PageContainer className="relative py-12 sm:py-16 lg:py-20">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500 mb-6">
            {breadcrumb.map((item, i) => (
              <span key={item.label} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-slate-300">/</span>}
                {item.href ? (
                  <Link href={item.href} className="hover:text-blue-600 transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-slate-700 font-medium">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
            {icon && (
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br sm:h-16 sm:w-16 ${accent} text-3xl shadow-xl shadow-blue-600/20 ring-4 ring-white sm:text-4xl`}
              >
                {icon}
              </div>
            )}
            <div className="min-w-0 flex-1">
              {badge && (
                <span className="inline-block rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold uppercase tracking-widest px-3 py-1 mb-3 border border-blue-200/80">
                  {badge}
                </span>
              )}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-slate-50 tracking-tight leading-[1.2] text-pretty max-w-4xl">
                {title}
              </h1>
              <div className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500" aria-hidden />
              {description && (
                <p className="mt-4 text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed">{description}</p>
              )}
              {meta && <p className="mt-3 text-sm text-slate-400">{meta}</p>}
            </div>
          </div>
          {children && <div className="shrink-0">{children}</div>}
        </div>
      </PageContainer>
    </section>
  );
}
