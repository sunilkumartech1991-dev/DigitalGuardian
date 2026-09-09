import { PRODUCT_NAME, WHO_ITS_FOR } from "@/lib/content";

export function WhoItsFor() {
  return (
    <section className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-slate-50 to-blue-50/50 dark:from-slate-900 dark:to-slate-800/80 p-8 sm:p-10 lg:p-12">
      <p className="dg-section-label text-center mb-3">Built for everyone</p>
      <h2 className="text-3xl font-black text-slate-900 dark:text-slate-50 text-center mb-10">
        Who uses {PRODUCT_NAME}?
      </h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {WHO_ITS_FOR.map((item) => (
          <div key={item.title} className="dg-card-solid p-6 text-center">
            <span className="text-3xl">{item.icon}</span>
            <h3 className="mt-3 font-bold text-slate-900 dark:text-slate-100">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
