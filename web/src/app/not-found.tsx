import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageContainer } from "@/components/layout/PageContainer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <main className="flex-1 flex items-center justify-center py-20">
        <PageContainer className="text-center max-w-lg">
          <p className="text-7xl mb-4">🔍</p>
          <h1 className="text-3xl font-black text-slate-900">Page not found</h1>
          <p className="mt-4 text-slate-600 leading-relaxed">
            This page doesn&apos;t exist. Try one of our free safety tools or return home.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="dg-btn-primary px-6 py-3">
              Back to home
            </Link>
            <Link href="/check/message" className="dg-btn-secondary px-6 py-3">
              Check a message
            </Link>
          </div>
        </PageContainer>
      </main>
      <Footer />
    </div>
  );
}
