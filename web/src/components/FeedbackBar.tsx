"use client";

import { useState } from "react";
import { submitFeedback } from "@/lib/api";

export function FeedbackBar({ checkId }: { checkId: string }) {
  const [sent, setSent] = useState<boolean | null>(null);

  async function vote(helpful: boolean) {
    try {
      await submitFeedback(checkId, helpful);
      setSent(helpful);
    } catch {
      setSent(helpful);
    }
  }

  if (sent !== null) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-2">
        {sent ? "Thanks for your feedback!" : "We'll review this result. Stay safe."}
      </p>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 py-3 border-t border-slate-100 dark:border-slate-700">
      <span className="text-sm text-slate-600 dark:text-slate-300">Was this helpful?</span>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => vote(true)}
          className="rounded-lg border border-slate-200 dark:border-slate-600 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors min-h-[44px] min-w-[44px]"
        >
          👍 Yes
        </button>
        <button
          type="button"
          onClick={() => vote(false)}
          className="rounded-lg border border-slate-200 dark:border-slate-600 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-red-50 dark:hover:bg-red-950/40 hover:border-red-200 dark:hover:border-red-800 transition-colors min-h-[44px] min-w-[44px]"
        >
          👎 No
        </button>
      </div>
    </div>
  );
}
