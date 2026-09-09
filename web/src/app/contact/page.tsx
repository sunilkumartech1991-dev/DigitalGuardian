"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHero } from "@/components/layout/PageHero";
import { COMPANY_NAME, OFFICIAL_EMAIL, PRODUCT_NAME } from "@/lib/content";
import { submitContactForm } from "@/lib/api";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const result = await submitContactForm({
        name: (data.get("name") as string).trim(),
        email: (data.get("email") as string).trim(),
        subject: data.get("subject") as string,
        message: (data.get("message") as string).trim(),
      });
      setSuccessMessage(result.message);
      setSubmitted(true);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Header />
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        title="Contact us"
        description={`Reach ${COMPANY_NAME} — the team behind ${PRODUCT_NAME}.`}
      />

      <main className="flex-1 py-12 sm:py-16 lg:py-20">
        <PageContainer>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-4">
              <div className="space-y-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
                <div className="dg-card-solid p-6 border-blue-100 dark:border-blue-900/50 bg-blue-50/40 dark:bg-blue-950/30">
                  <p className="dg-section-label mb-2">Official email</p>
                  <a
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="text-blue-600 dark:text-blue-400 hover:underline font-semibold text-lg break-all"
                  >
                    {OFFICIAL_EMAIL}
                  </a>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Messages from the form are delivered to this inbox. We reply from the same address.
                  </p>
                </div>
                <div className="dg-card-solid p-6">
                  <p className="dg-section-label mb-2">Response time</p>
                  <p className="text-slate-700 dark:text-slate-300 font-medium text-sm leading-relaxed">
                    We aim to respond within 2 business days.
                  </p>
                </div>
                <div className="dg-card-solid p-6">
                  <p className="dg-section-label mb-2">Report a crime</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    If you&apos;ve been scammed, report at{" "}
                    <a
                      href="https://cybercrime.gov.in/"
                      className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      cybercrime.gov.in
                    </a>{" "}
                    or call{" "}
                    <a href="tel:1930" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                      1930
                    </a>{" "}
                    (Cyber Helpline).
                  </p>
                </div>
                <div className="dg-card-solid p-6 border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/30">
                  <p className="text-sm font-bold text-amber-900 dark:text-amber-100">We cannot recover lost money</p>
                  <p className="text-sm text-amber-800 dark:text-amber-200 mt-2 leading-relaxed">
                    {PRODUCT_NAME} helps you check scams — we are not a bank or police agency. For financial fraud,
                    contact your bank immediately and file a report.
                  </p>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 dg-card-solid p-6 sm:p-8 lg:p-10 dg-animate-in">
              {submitted ? (
                <div className="text-center py-12">
                  <p className="text-5xl mb-4">✉️</p>
                  <p className="text-xl font-bold text-slate-900 dark:text-slate-100">Message sent</p>
                  <p className="text-slate-600 dark:text-slate-300 mt-3 max-w-md mx-auto">
                    {successMessage ?? "Thank you — we received your message."}
                  </p>
                  <button
                    type="button"
                    className="dg-btn-secondary mt-8 px-6 py-3 text-sm"
                    onClick={() => {
                      setSubmitted(false);
                      setSuccessMessage(null);
                    }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error ? (
                    <div
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-100"
                      role="alert"
                    >
                      {error}
                    </div>
                  ) : null}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Your name
                      </label>
                      <input id="name" name="name" required className="dg-input py-3" disabled={submitting} />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Your email address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="dg-input py-3"
                        disabled={submitting}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      className="dg-input py-3 bg-white dark:bg-slate-900"
                      disabled={submitting}
                    >
                      <option>General inquiry</option>
                      <option>Incorrect check result</option>
                      <option>Privacy / data request</option>
                      <option>Partnership / B2B</option>
                      <option>Press / media</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      className="dg-input py-3 resize-y min-h-[140px]"
                      disabled={submitting}
                    />
                  </div>
                  <button type="submit" className="dg-btn-primary w-full py-4 text-base" disabled={submitting}>
                    {submitting ? "Sending…" : "Send message"}
                  </button>
                  <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                    By submitting, you agree to our{" "}
                    <Link href="/privacy" className="underline font-medium">
                      Privacy Policy
                    </Link>{" "}
                    and <Link href="/disclaimer" className="underline font-medium">Disclaimer</Link>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </PageContainer>
      </main>
      <Footer />
    </div>
  );
}
