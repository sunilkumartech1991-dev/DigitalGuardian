"use client";

import type { ToolConfig } from "@/lib/api";
import { hasDevanagari, HINDI_TEXT_CLASS } from "@/lib/text";

interface CheckFormProps {
  tool: ToolConfig;
  content: string;
  onContentChange: (v: string) => void;
  imageFile: File | null;
  onImageFileChange: (f: File | null) => void;
  upiId: string;
  onUpiIdChange: (v: string) => void;
  amount: string;
  onAmountChange: (v: string) => void;
  payContext: string;
  onPayContextChange: (v: string) => void;
  loading: boolean;
  onSubmit: () => void;
}

export function CheckForm({
  tool,
  content,
  onContentChange,
  imageFile,
  onImageFileChange,
  upiId,
  onUpiIdChange,
  amount,
  onAmountChange,
  payContext,
  onPayContextChange,
  loading,
  onSubmit,
}: CheckFormProps) {
  const inputClass =
    "dg-input dg-hindi-text file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 dark:file:bg-blue-950 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 dark:file:text-blue-300 focus:ring-4 focus:ring-blue-500/10";

  const textLang = hasDevanagari(content) || hasDevanagari(payContext) ? "hi" : undefined;

  const canSubmitScreenshot = tool.inputMode === "screenshot" && (imageFile !== null || content.trim().length >= 3);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="space-y-4"
    >
      <p className={`text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 ${HINDI_TEXT_CLASS}`}>
        <span className="text-base" aria-hidden>🇮🇳</span>
        <span>
          English, <span lang="hi">हिंदी</span> & Hinglish supported — paste messages in any language
        </span>
      </p>

      {tool.inputMode === "screenshot" && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Upload screenshot (PNG, JPG, WebP — max 5 MB)
            </label>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={(e) => onImageFileChange(e.target.files?.[0] ?? null)}
              className={inputClass}
            />
            {imageFile && (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Selected: {imageFile.name} ({Math.round(imageFile.size / 1024)} KB)
              </p>
            )}
          </div>
          <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden>
              <div className="w-full border-t border-slate-200 dark:border-slate-700" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-slate-800 px-2 text-slate-400">or paste text</span>
            </div>
          </div>
          <textarea
            value={content}
            onChange={(e) => onContentChange(e.target.value)}
            placeholder={tool.placeholder}
            lang={textLang}
            minLength={3}
            rows={5}
            className={`${inputClass} resize-y min-h-[120px]`}
          />
        </div>
      )}

      {tool.inputMode === "textarea" && (
        <textarea
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          placeholder={tool.placeholder}
          lang={textLang}
          required
          minLength={3}
          rows={6}
          className={`${inputClass} resize-y min-h-[160px]`}
        />
      )}

      {(tool.inputMode === "url" || tool.inputMode === "phone") && (
        <input
          type={tool.inputMode === "url" ? "url" : "tel"}
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          placeholder={tool.placeholder}
          required
          minLength={3}
          className={inputClass}
        />
      )}

      {tool.inputMode === "payment" && (
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">UPI ID / VPA</label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => onUpiIdChange(e.target.value)}
              placeholder="name@upi or 9876543210@ybl"
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Amount (optional)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => onAmountChange(e.target.value)}
              placeholder="₹ amount"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Context (optional)
            </label>
            <textarea
              value={payContext}
              onChange={(e) => onPayContextChange(e.target.value)}
              placeholder="Why are you being asked to pay?"
              lang={hasDevanagari(payContext) ? "hi" : undefined}
              rows={3}
              className={`${inputClass} min-h-[80px]`}
            />
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={loading || (tool.inputMode === "screenshot" && !canSubmitScreenshot)}
        className="dg-btn-primary w-full py-4 text-base sm:text-lg shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <span className="inline-block h-5 w-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            {tool.inputMode === "screenshot" && imageFile ? "Extracting text…" : "Analyzing…"}
          </>
        ) : (
          <>🛡 Check Now — Is it a scam?</>
        )}
      </button>

      <p className="text-center text-xs text-slate-400 dark:text-slate-500 flex items-center justify-center gap-1.5">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
        We never ask for OTP, UPI PIN, or passwords
      </p>
    </form>
  );
}
