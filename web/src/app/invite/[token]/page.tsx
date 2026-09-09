"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHero } from "@/components/layout/PageHero";
import { useAuth } from "@/components/AuthProvider";
import { API_BASE_URL } from "@/lib/api";
import { authHeaders, getAccessToken, verifyOtp, sendOtp } from "@/lib/auth";

type InvitePreview = {
  token: string;
  protectorPhoneMasked: string;
  relationship: string;
  status: string;
  expiresAt?: string;
};

export default function InvitePage({ params }: { params: { token: string } }) {
  const router = useRouter();
  const { refreshAuth, user } = useAuth();
  const token = params.token;
  const [preview, setPreview] = useState<InvitePreview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [accepting, setAccepting] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpStep, setOtpStep] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/family/invites/${token}`);
        if (!res.ok) throw new Error("Invite not found or expired");
        const data = (await res.json()) as InvitePreview;
        if (!cancelled) setPreview(data);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Could not load invite");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  async function handleAccept() {
    setAccepting(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/family/invites/${token}/accept`, {
        method: "POST",
        headers: authHeaders(),
      });
      if (res.status === 401) {
        setOtpStep(true);
        return;
      }
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message ?? "Could not accept invite");
      }
      router.push("/account?family=accepted");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Accept failed");
    } finally {
      setAccepting(false);
    }
  }

  async function handleLoginAndAccept(e: React.FormEvent) {
    e.preventDefault();
    setAccepting(true);
    setError(null);
    try {
      if (!otpStep) {
        await sendOtp(phone.trim());
        setOtpStep(true);
        return;
      }
      await verifyOtp(phone.trim(), otp.trim());
      await refreshAuth();
      if (!getAccessToken()) throw new Error("Login failed");
      await handleAccept();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setAccepting(false);
    }
  }

  return (
    <>
      <Header />
      <PageContainer>
        <PageHero
          title="Family protection invite"
          description="A trusted contact wants to receive high-risk alerts if you run a scam check — never the message text."
        />

        {loading && <p className="text-slate-600">Loading invite…</p>}
        {error && !preview && <p className="text-red-600">{error}</p>}

        {preview && (
          <div className="max-w-lg mx-auto mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div>
              <p className="text-sm text-slate-500">Invite from</p>
              <p className="text-xl font-semibold">{preview.protectorPhoneMasked}</p>
              <p className="mt-2 text-slate-600">Relationship: {preview.relationship}</p>
            </div>

            <div className="rounded-lg bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950">
              <strong>Privacy:</strong> If you accept, we may notify this person when a check scores
              high risk (≥80). We never send them the message you checked.
            </div>

            {user ? (
              <button
                type="button"
                disabled={accepting}
                onClick={handleAccept}
                className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {accepting ? "Enabling…" : "I agree — enable family alerts"}
              </button>
            ) : (
              <form onSubmit={handleLoginAndAccept} className="space-y-4">
                <p className="text-sm text-slate-600">Log in with the phone number this invite was sent to.</p>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  required
                />
                {otpStep && (
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="OTP"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    required
                  />
                )}
                <button
                  type="submit"
                  disabled={accepting}
                  className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                  {accepting ? "Please wait…" : otpStep ? "Verify & accept" : "Send OTP"}
                </button>
              </form>
            )}

            {error && <p className="text-red-600 text-sm">{error}</p>}

            <p className="text-center text-sm text-slate-500">
              <Link href="/" className="text-indigo-600 hover:underline">
                Back to home
              </Link>
            </p>
          </div>
        )}
      </PageContainer>
      <Footer />
    </>
  );
}
