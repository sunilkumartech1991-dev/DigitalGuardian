import Link from "next/link";
import { SITE_CONTAINER } from "@/lib/layout";
import { COMPANY_BYLINE, COMPANY_NAME, MOBILE_APPS, OFFICIAL_EMAIL, PRODUCT_NAME } from "@/lib/content";
import { LogoMark } from "@/components/brand/LogoMark";
import { FooterTools } from "@/components/layout/FooterTools";
import { VisitorCounter } from "@/components/VisitorCounter";

export function Footer() {
  return (
    <footer className="relative border-t border-slate-800/50 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-slate-300 mt-auto overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent pointer-events-none" aria-hidden />
      <div className={`${SITE_CONTAINER} py-14 sm:py-16`}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-bold text-white flex items-center gap-2.5 text-lg">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg shadow-md shadow-blue-600/20">
                <LogoMark size={36} title={false} className="h-full w-full" />
              </span>
              {PRODUCT_NAME}
            </p>
            <p className="mt-3 text-sm text-slate-400 max-w-sm leading-relaxed">
              Before you trust it, check it. Free scam checking built for India — messages,
              links, UPI, phone numbers, and more.
            </p>
            <p className="mt-2 text-xs text-slate-500">
              <a href={`mailto:${OFFICIAL_EMAIL}`} className="hover:text-slate-300 transition-colors">
                {OFFICIAL_EMAIL}
              </a>
            </p>
            <p className="mt-4 text-xs text-indigo-300 font-semibold">
              📱 {MOBILE_APPS.platforms.map((p) => p.name).join(" & ")} apps — {MOBILE_APPS.status}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link href="/about" className="text-slate-400 hover:text-white transition-colors">About</Link>
              <Link href="/#tools" className="text-slate-400 hover:text-white transition-colors">All tools</Link>
              <Link href="/#faq" className="text-slate-400 hover:text-white transition-colors">FAQ</Link>
              <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">Contact</Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="dg-section-label text-slate-500 mb-5">Free tools by category</p>
            <FooterTools />
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 space-y-6">
          <div className="flex justify-center sm:justify-start">
            <VisitorCounter theme="dark" />
          </div>
          <div className="flex flex-col sm:flex-row justify-between gap-4 text-xs text-slate-500">
            <div className="space-y-2 max-w-xl">
              <p className="text-sm sm:text-base font-semibold text-slate-100">{COMPANY_BYLINE}</p>
              <p>We never ask for OTP, UPI PIN, or passwords. Not affiliated with any government agency or bank.</p>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              <Link href="/privacy" className="hover:text-slate-300">Privacy</Link>
              <Link href="/terms" className="hover:text-slate-300">Terms</Link>
              <Link href="/disclaimer" className="hover:text-slate-300">Disclaimer</Link>
              <Link href="/cookies" className="hover:text-slate-300">Cookies</Link>
              <span>© {new Date().getFullYear()} {COMPANY_NAME}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
