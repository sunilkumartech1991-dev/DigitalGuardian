"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHero } from "@/components/layout/PageHero";
import { useAuth } from "@/components/AuthProvider";
import { sendOtp, verifyOtp } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const { refreshAuth } = useAuth();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await sendOtp(phone.trim());
      setStep("otp");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send OTP");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await verifyOtp(phone.trim(), otp.trim());
      await refreshAuth();
      router.push("/account");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid OTP");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Header />
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Login" }]}
        title="Sign in with OTP"
        description="Free account — 10 checks per month, saved on mobile app. No password needed."
      />
      <main className="flex-1 py-12">
        <PageContainer className="max-w-md">
          <div className="dg-card-solid p-6 sm:p-8">
            {step === "phone" ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Mobile number (India)
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="dg-input mt-2 w-full"
                    required
                  />
                </label>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  We send a one-time code by SMS. Dev/staging may use OTP <code>123456</code>.
                </p>
                <button type="submit" disabled={loading} className="dg-btn-primary w-full py-3">
                  {loading ? "Sending…" : "Send OTP"}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerify} className="space-y-4">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Code sent to <strong>{phone}</strong>{" "}
                  <button
                    type="button"
                    className="text-blue-600 hover:underline text-sm font-semibold"
                    onClick={() => setStep("phone")}
                  >
                    Change
                  </button>
                </p>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  OTP
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="6-digit code"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="dg-input mt-2 w-full tracking-widest"
                    maxLength={6}
                    required
                  />
                </label>
                <button type="submit" disabled={loading} className="dg-btn-primary w-full py-3">
                  {loading ? "Verifying…" : "Verify & sign in"}
                </button>
              </form>
            )}
            {error && (
              <p className="mt-4 text-sm text-red-600 dark:text-red-400 font-medium" role="alert">
                {error}
              </p>
            )}
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            No account?{" "}
            <Link href="/check/message" className="text-blue-600 font-semibold hover:underline">
              Check anonymously
            </Link>{" "}
            (5/day without login)
          </p>
        </PageContainer>
      </main>
      <Footer />
    </div>
  );
}
