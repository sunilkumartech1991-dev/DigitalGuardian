import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHero } from "@/components/layout/PageHero";
import { ResultView } from "@/components/ResultView";
import { API_BASE_URL } from "@/lib/api";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.digitalfraudsafe.in";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const res = await fetch(`${API_BASE_URL}/checks/${id}`, { cache: "no-store" });
    if (!res.ok) return { title: "Check result" };
    const data = (await res.json()) as { risk_level?: string; risk_score?: number };
    const level = (data.risk_level ?? "unknown").toUpperCase();
    const score = data.risk_score ?? 0;
    const title = `${level} risk (${score}/100)`;
    const description =
      "Digital Guardian safety check result. Guidance only — verify independently before paying or sharing OTP.";
    return {
      title,
      description,
      openGraph: {
        title: `${title} — Digital Guardian`,
        description,
        url: `${SITE_URL}/check/result/${id}`,
        siteName: "Digital Guardian",
        type: "website",
        locale: "en_IN",
      },
      twitter: { card: "summary", title: `${title} — Digital Guardian`, description },
    };
  } catch {
    return { title: "Check result" };
  }
}

export default async function ResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Check result" }]}
        title="Your check result"
        description="Review carefully before taking any action"
      />

      <main className="flex-1 py-12 sm:py-16 lg:py-20">
        <PageContainer>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8 space-y-8 dg-animate-in">
              <ResultView id={id} />

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/check/message" className="dg-btn-primary text-center py-3.5 px-6 flex-1">
                  Check something else
                </Link>
                <Link
                  href="/"
                  className="dg-btn-secondary text-center py-3.5 px-6 flex-1"
                >
                  All tools
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
                <div className="dg-card-solid p-6 border-amber-100 dark:border-amber-900/50 bg-amber-50/40 dark:bg-amber-950/30">
                  <p className="text-sm font-bold text-amber-900 dark:text-amber-100">Need to report a scam?</p>
                  <p className="mt-2 text-sm text-amber-800/90 dark:text-amber-200/90 leading-relaxed">
                    We cannot recover lost money. For helpline numbers and reporting steps, see{" "}
                    <Link href="/contact" className="underline font-medium hover:text-amber-950 dark:hover:text-amber-100">
                      Contact
                    </Link>{" "}
                    or our{" "}
                    <Link href="/#faq" className="underline font-medium hover:text-amber-950 dark:hover:text-amber-100">
                      FAQ
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
