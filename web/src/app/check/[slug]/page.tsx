"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHero } from "@/components/layout/PageHero";
import { CheckForm } from "@/components/CheckForm";
import { ExampleChips } from "@/components/ExampleChips";
import { ResultCard } from "@/components/ResultCard";
import { RateLimitUpsell } from "@/components/RateLimitUpsell";
import { ToolPageSidebar, ToolPageContent } from "@/components/ToolPageExtras";
import { useLocale } from "@/components/LanguageToggle";
import { localizeTool } from "@/lib/tool-i18n";
import { getTool, runCheck, runScreenshotCheck, CheckApiError, type CheckResponse } from "@/lib/api";

export default function CheckToolPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const locale = useLocale();
  const rawTool = getTool(slug);
  const tool = rawTool ? localizeTool(rawTool, locale) : null;

  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [upiId, setUpiId] = useState("");
  const [amount, setAmount] = useState("");
  const [payContext, setPayContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CheckResponse | null>(null);

  if (!tool) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <PageContainer className="py-20 text-center">
            <p className="text-6xl mb-4">🔍</p>
            <p className="text-2xl font-bold text-slate-900">Tool not found</p>
            <Link href="/" className="mt-6 inline-block dg-btn-primary px-6 py-3">
              Back to home
            </Link>
          </PageContainer>
        </main>
        <Footer />
      </div>
    );
  }

  async function handleCheck() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      let res: CheckResponse;

      if (tool!.inputMode === "screenshot") {
        if (imageFile) {
          res = await runScreenshotCheck({
            file: imageFile,
            category_hint: tool!.categoryHint,
          });
          router.replace(`/check/result/${res.id}`);
          return;
        }
        if (content.trim().length >= 3) {
          res = await runCheck({
            check_type: "screenshot",
            content,
            category_hint: tool!.categoryHint,
          });
        } else {
          setError("Upload a screenshot image or paste at least 3 characters of text.");
          return;
        }
      } else {
        res = await runCheck({
          check_type: tool!.checkType,
          content: tool!.inputMode === "payment" ? undefined : content,
          category_hint: tool!.categoryHint,
          payment:
            tool!.inputMode === "payment"
              ? { upi_id: upiId, amount: amount ? parseFloat(amount) : undefined, context: payContext || undefined }
              : undefined,
        });
      }

      setResult(res);
      router.replace(`/check/result/${res.id}`, { scroll: false });
    } catch (err) {
      if (err instanceof CheckApiError && err.code === "RATE_LIMIT_EXCEEDED") {
        setError("RATE_LIMIT");
      } else {
        setError(err instanceof Error ? err.message : "Check failed. Is the API running?");
      }
    } finally {
      setLoading(false);
    }
  }

  function fillExample(text: string) {
    if (tool!.inputMode === "payment") setPayContext(text);
    else setContent(text);
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />
      <PageHero
        breadcrumb={[
          { label: locale === "hi" ? "होम" : "Home", href: "/" },
          { label: locale === "hi" ? "सुरक्षा टूल" : "Safety tools", href: "/#tools" },
          { label: tool.title },
        ]}
        title={tool.headline}
        description={tool.subhead}
        icon={tool.icon}
        accent={tool.accent}
        badge={tool.badge}
      />

      <main className="flex-1 py-12 sm:py-16 lg:py-20">
        <PageContainer>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 lg:items-start">
            <div className="lg:col-span-8 space-y-8">
              <div className="dg-card-solid p-6 sm:p-8 lg:p-10 dg-animate-in">
                <ExampleChips examples={tool.examples} onSelect={fillExample} />
                <div className="mt-8">
                  <CheckForm
                    tool={tool}
                    content={content}
                    onContentChange={setContent}
                    imageFile={imageFile}
                    onImageFileChange={setImageFile}
                    upiId={upiId}
                    onUpiIdChange={setUpiId}
                    amount={amount}
                    onAmountChange={setAmount}
                    payContext={payContext}
                    onPayContextChange={setPayContext}
                    loading={loading}
                    onSubmit={handleCheck}
                  />
                </div>
              </div>

              {error === "RATE_LIMIT" ? (
                <RateLimitUpsell />
              ) : error ? (
                <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-6 dg-animate-in">
                  <p className="font-bold text-red-900">Unable to complete check</p>
                  <p className="text-sm text-red-700 mt-2">{error}</p>
                </div>
              ) : null}

              {result && (
                <div className="dg-animate-in">
                  <ResultCard result={result} />
                </div>
              )}

              <ToolPageContent tool={tool} locale={locale} />

            </div>

            <ToolPageSidebar tool={tool} locale={locale} />
          </div>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
