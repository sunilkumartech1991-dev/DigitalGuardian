import { SAFETY_TIPS } from "@/lib/content";

export function SafetyTips() {
  return (
    <section id="safety-tips" className="scroll-mt-28">
      <p className="dg-section-label text-center mb-3">Protect yourself</p>
      <h2 className="text-3xl font-black text-slate-900 dark:text-slate-50 text-center mb-10">
        6 rules every Indian should know
      </h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SAFETY_TIPS.map((tip, i) => (
          <div key={tip.title} className="dg-card-solid p-6 sm:p-7 relative">
            <span className="absolute top-5 right-6 text-3xl font-black text-slate-100 dark:text-slate-800">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-2xl">{tip.icon}</span>
            <h3 className="mt-3 font-bold text-slate-900 dark:text-slate-100">{tip.title}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{tip.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
