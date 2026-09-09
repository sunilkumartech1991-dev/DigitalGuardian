import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { PageHero } from "./PageHero";
import { PageContainer } from "./PageContainer";

export interface LegalSection {
  id: string;
  title: string;
}

interface LegalPageLayoutProps {
  title: string;
  description?: string;
  lastUpdated?: string;
  sections?: LegalSection[];
  /** Current page path — hides it from Related pages (e.g. "/privacy") */
  currentPath?: string;
  children: React.ReactNode;
}

const RELATED_LINKS = [
  { href: "/about", label: "About" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
  { href: "/contact", label: "Contact" },
];

function RelatedLinks({ currentPath, compact = false }: { currentPath?: string; compact?: boolean }) {
  const links = RELATED_LINKS.filter((link) => link.href !== currentPath);

  if (compact) {
    return (
      <div className="flex flex-wrap gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-200 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <ul className="space-y-0.5">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="block px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function OnThisPageLinks({ sections, compact = false }: { sections: LegalSection[]; compact?: boolean }) {
  if (compact) {
    return (
      <div className="flex gap-2 overflow-x-auto pb-0.5 -mx-0.5 px-0.5 snap-x snap-mandatory scroll-smooth [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="shrink-0 snap-start max-w-[85vw] rounded-full border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-200 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-700 dark:hover:text-blue-300 transition-colors whitespace-nowrap"
          >
            {section.title}
          </a>
        ))}
      </div>
    );
  }

  return (
    <ul className="space-y-0.5">
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="block px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            {section.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function LegalPageLayout({
  title,
  description,
  lastUpdated = "19 August 2026",
  sections,
  currentPath,
  children,
}: LegalPageLayoutProps) {
  const hasSections = sections && sections.length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Header />
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: title }]}
        title={title}
        description={description}
        meta={`Last updated: ${lastUpdated}`}
      />
      <main className="flex-1 py-12 sm:py-16 lg:py-20">
        <PageContainer>
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10 lg:items-start">
            {/* Mobile — compact nav above article */}
            <div className="lg:hidden col-span-full space-y-3 min-w-0">
              {hasSections && (
                <nav className="dg-card-solid p-4 min-w-0" aria-label="On this page">
                  <p className="dg-section-label mb-2.5">On this page</p>
                  <OnThisPageLinks sections={sections} compact />
                </nav>
              )}
              <nav className="dg-card-solid p-4 min-w-0" aria-label="Related pages">
                <p className="dg-section-label mb-2.5">Related pages</p>
                <RelatedLinks currentPath={currentPath} compact />
              </nav>
            </div>

            {/* Desktop sidebar */}
            <aside className="hidden lg:block lg:col-span-3 min-w-0">
              <div className="space-y-5 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
                {hasSections && (
                  <nav className="dg-card-solid p-5" aria-label="On this page">
                    <p className="dg-section-label mb-3 px-1">On this page</p>
                    <OnThisPageLinks sections={sections} />
                  </nav>
                )}

                <nav className="dg-card-solid p-5" aria-label="Related pages">
                  <p className="dg-section-label mb-3 px-1">Related pages</p>
                  <RelatedLinks currentPath={currentPath} />
                </nav>
              </div>
            </aside>

            <article className="lg:col-span-9 min-w-0">
              <div className="dg-card-solid p-6 sm:p-8 lg:p-12 dg-prose dg-animate-in">
                {children}
              </div>
            </article>
          </div>
        </PageContainer>
      </main>
      <Footer />
    </div>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function LegalTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="dg-table-wrap not-prose">
      <table className="dg-table">
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LegalCallout({
  variant = "info",
  children,
}: {
  variant?: "info" | "warning" | "neutral";
  children: React.ReactNode;
}) {
  const styles = {
    info: "border-blue-200 dark:border-blue-800 bg-blue-50/60 dark:bg-blue-950/40 text-blue-950 dark:text-blue-100",
    warning: "border-amber-200 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100",
    neutral: "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200",
  };
  return <div className={`dg-callout ${styles[variant]}`}>{children}</div>;
}

export function LegalFooterNote({ children }: { children: React.ReactNode }) {
  return <p className="dg-footer-note">{children}</p>;
}
