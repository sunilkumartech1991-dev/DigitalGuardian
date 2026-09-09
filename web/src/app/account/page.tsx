"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHero } from "@/components/layout/PageHero";
import { useAuth } from "@/components/AuthProvider";
import { deleteAccount } from "@/lib/auth";

export default function AccountPage() {
  const router = useRouter();
  const { user, quota, loading, logout, refreshAuth } = useAuth();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [loading, user, router]);

  async function handleDelete() {
    if (!confirm("Delete your account permanently? This cannot be undone.")) return;
    setDeleting(true);
    setError(null);
    try {
      await deleteAccount();
      logout();
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setDeleting(false);
    }
  }

  if (loading || !user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center text-slate-500">Loading…</main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Header />
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Account" }]}
        title="Your account"
        description="Free tier — 10 safety checks per month when signed in."
      />
      <main className="flex-1 py-12">
        <PageContainer className="max-w-lg space-y-6">
          <div className="dg-card-solid p-6 space-y-4">
            <div>
              <p className="dg-section-label">Phone</p>
              <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">{user.phone}</p>
            </div>
            {quota && (
              <div>
                <p className="dg-section-label">Monthly quota</p>
                <p className="text-2xl font-black text-blue-700 dark:text-blue-300">
                  {quota.remaining}{" "}
                  <span className="text-base font-semibold text-slate-500">/ {quota.limit} left</span>
                </p>
                <p className="text-sm text-slate-500 mt-1">{quota.used} used this month</p>
              </div>
            )}
            <button
              type="button"
              onClick={() => refreshAuth()}
              className="dg-btn-secondary w-full py-2.5 text-sm"
            >
              Refresh quota
            </button>
          </div>

          <div className="dg-card-solid p-6 border-red-100 dark:border-red-900/50">
            <p className="font-semibold text-slate-900 dark:text-slate-100">Delete account</p>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
              Removes your profile from our servers (GDPR-style). Check history on web is not stored
              today; mobile history is cleared on uninstall.
            </p>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="mt-4 w-full rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/40 px-4 py-2.5 text-sm font-semibold text-red-700 dark:text-red-300 hover:bg-red-100"
            >
              {deleting ? "Deleting…" : "Delete my account"}
            </button>
            {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          </div>

          <div className="flex gap-3">
            <Link href="/check/message" className="dg-btn-primary flex-1 text-center py-3">
              Run a check
            </Link>
            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="dg-btn-secondary flex-1 py-3"
            >
              Sign out
            </button>
          </div>
        </PageContainer>
      </main>
      <Footer />
    </div>
  );
}
