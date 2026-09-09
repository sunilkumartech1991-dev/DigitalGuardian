import { HomeHeroI18n } from "@/components/HomeHeroI18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileAppBanner } from "@/components/MobileAppBanner";
import { PageContainer } from "@/components/layout/PageContainer";
import { MobileAppsSection } from "@/components/MobileAppsSection";
import { HomeFaq } from "@/components/HomeFaq";
import { SuccessStories } from "@/components/SuccessStories";
import { TrustStrip } from "@/components/TrustStrip";
import { TrendingScams } from "@/components/TrendingScams";
import { HeroExampleCarousel } from "@/components/HeroExampleCarousel";
import { SafetyTips } from "@/components/SafetyTips";
import { ToolsByCategory } from "@/components/ToolsByCategory";
import { WhoItsFor } from "@/components/WhoItsFor";
import { TOOLS } from "@/lib/api";
import { PORTAL_GOAL } from "@/lib/content";

export default function HomePage() {
  const toolCount = TOOLS.length;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <MobileAppBanner />

      <section className="dg-hero-bg relative overflow-hidden border-b border-slate-200/60 dark:border-slate-800/80">
        <div className="dg-hero-orbs" aria-hidden />
        <div className="dg-hero-grid" aria-hidden />
        <PageContainer className="relative py-14 sm:py-20 lg:py-24">
          <div className="grid xl:grid-cols-2 gap-10 xl:gap-16 items-center">
            <div className="dg-animate-in min-w-0 w-full">
              <HomeHeroI18n toolCount={toolCount} portalGoal={PORTAL_GOAL} />
              <div className="mt-7">
                <TrustStrip />
              </div>
            </div>

            <div className="hidden md:block dg-animate-in dg-stagger-2 mt-10 xl:mt-0 min-w-0">
              <HeroExampleCarousel />
            </div>
          </div>

          <div className="mt-8 md:hidden dg-animate-in">
            <HeroExampleCarousel compact />
          </div>

          <div className="mt-12 sm:mt-16 dg-animate-in dg-stagger-3">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {[
                { n: String(toolCount), l: "Free safety tools", icon: "🛠️", tint: "from-blue-500/10 to-indigo-500/5" },
                { n: "Fast", l: "Typical check time", icon: "⚡", tint: "from-amber-500/10 to-orange-500/5" },
                { n: "0", l: "OTP or PIN asked", icon: "🔒", tint: "from-emerald-500/10 to-teal-500/5" },
                { n: "🇮🇳", l: "Built for India", icon: "", tint: "from-violet-500/10 to-purple-500/5" },
              ].map((s) => (
                <div
                  key={s.l}
                  className={`dg-stat-card px-5 py-5 text-center bg-gradient-to-br ${s.tint}`}
                >
                  {s.icon && <p className="text-xl mb-1">{s.icon}</p>}
                  <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-50">{s.n}</p>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <main className="flex-1 py-14 sm:py-20 lg:py-24">
        <PageContainer className="space-y-20 lg:space-y-28">
          <TrendingScams />

          <MobileAppsSection />

          <section id="tools" className="scroll-mt-28">
            <div className="mb-12">
              <p className="dg-section-label mb-2">Complete toolkit</p>
              <div className="flex flex-col gap-3 xl:flex-row xl:items-baseline xl:gap-4">
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-slate-50 tracking-tight shrink-0">
                  All {toolCount} free safety tools
                </h2>
                <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 xl:whitespace-nowrap">
                  Pick a category below — each group focuses on a type of scam. Every check uses the same trusted safety engine.
                </p>
              </div>
            </div>
            <ToolsByCategory />
          </section>

          <SafetyTips />

          <section>
            <p className="dg-section-label text-center mb-3">Simple process</p>
            <h2 className="text-3xl font-black text-slate-900 dark:text-slate-50 text-center mb-12">How it works</h2>
            <div className="grid gap-6 lg:grid-cols-3">
              {[
                { step: "01", icon: "📋", title: "Paste or enter", desc: "Message, link, phone, or UPI details — takes 10 seconds", color: "from-blue-500 to-indigo-600" },
                { step: "02", icon: "🔍", title: "We analyze", desc: "India-specific rules + AI review flag known scam patterns", color: "from-indigo-500 to-violet-600" },
                { step: "03", icon: "✅", title: "Review & decide", desc: "Risk score, DO NOT list, and clear next steps", color: "from-violet-500 to-teal-600" },
              ].map((item) => (
                <div key={item.step} className="dg-card-solid dg-card-glow p-8 relative overflow-hidden group">
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color} opacity-80`} />
                  <span className="absolute top-4 right-6 text-5xl font-black text-slate-100 group-hover:text-blue-50 transition-colors">
                    {item.step}
                  </span>
                  <div className="relative">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-2xl mb-5 text-white shadow-lg shadow-blue-600/20`}>
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">{item.title}</h3>
                    <p className="mt-2 text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <WhoItsFor />

          <HomeFaq />

          <SuccessStories />
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
