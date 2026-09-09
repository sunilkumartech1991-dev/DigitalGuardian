import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageContainer } from "@/components/layout/PageContainer";
import { FAQ_ITEMS, faqSlug } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return FAQ_ITEMS.map((item) => ({ slug: faqSlug(item.q) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = FAQ_ITEMS.find((f) => faqSlug(f.q) === slug);
  if (!item) return {};
  return {
    title: item.q,
    description: item.a.slice(0, 160),
    openGraph: {
      title: item.q,
      description: item.a.slice(0, 160),
      type: "article",
    },
  };
}

export default async function FaqPage({ params }: Props) {
  const { slug } = await params;
  const item = FAQ_ITEMS.find((f) => faqSlug(f.q) === slug);
  if (!item) notFound();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 sm:py-16">
        <PageContainer className="max-w-3xl">
          <nav className="text-sm text-slate-500 mb-6">
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/#faq" className="hover:text-blue-600">
              FAQ
            </Link>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-50">{item.q}</h1>
          <p className="mt-6 text-slate-700 dark:text-slate-300 leading-relaxed dg-hindi-text whitespace-pre-wrap">
            {item.a}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/check/message" className="dg-btn-primary px-6 py-3">
              Check a message free
            </Link>
            <Link href="/#faq" className="dg-btn-secondary px-6 py-3">
              All FAQ
            </Link>
          </div>
        </PageContainer>
      </main>
      <Footer />
    </div>
  );
}
