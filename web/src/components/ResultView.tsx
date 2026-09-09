"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCheck, waitForCheck, type CheckResponse } from "@/lib/api";
import { ResultCard } from "@/components/ResultCard";

export function ResultView({ id }: { id: string }) {
  const [result, setResult] = useState<CheckResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const initial = await getCheck(id);
        if (cancelled) return;

        if (initial.status === "processing") {
          setResult(initial);
          const final = await waitForCheck(id);
          if (!cancelled) setResult(final);
          return;
        }

        setResult(initial);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load result");
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (error) {
    return (
      <div className="rounded-2xl border-2 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/40 p-6">
        <p className="font-bold text-red-900 dark:text-red-200">Unable to load result</p>
        <p className="text-sm text-red-700 dark:text-red-300 mt-2">{error}</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="dg-card-solid p-10 text-center">
        <span className="inline-block h-8 w-8 rounded-full border-2 border-slate-200 dark:border-slate-600 border-t-blue-600 animate-spin" />
        <p className="mt-4 text-slate-600 dark:text-slate-300">Loading result…</p>
      </div>
    );
  }

  if (result.status === "processing") {
    return (
      <div className="dg-card-solid p-10 text-center space-y-4">
        <span className="inline-block h-10 w-10 rounded-full border-2 border-slate-200 dark:border-slate-600 border-t-pink-500 animate-spin" />
        <div>
          <p className="text-lg font-bold text-slate-900 dark:text-slate-100">Analyzing screenshot…</p>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
            {result.status_message ?? "Extracting text from your image, then running scam checks."}
          </p>
        </div>
      </div>
    );
  }

  if (result.status === "failed") {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border-2 border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-6">
          <p className="font-bold text-amber-950 dark:text-amber-100">Could not analyze screenshot</p>
          <p className="text-sm text-amber-900 dark:text-amber-200 mt-2">{result.confidence_note}</p>
        </div>
        <Link href="/check/screenshot" className="dg-btn-primary inline-block text-center py-3.5 px-6">
          Try again
        </Link>
      </div>
    );
  }

  return <ResultCard result={result} />;
}
