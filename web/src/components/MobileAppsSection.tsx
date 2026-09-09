import Link from "next/link";
import { MOBILE_APPS, PRODUCT_NAME } from "@/lib/content";
import { IconAndroid, IconApple } from "@/components/icons/NavIcons";

export function MobileAppsSection() {
  return (
    <section id="mobile-apps" className="scroll-mt-28">
      <div className="relative overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />

        <div className="relative p-8 sm:p-10 lg:p-12">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-12">
            <div className="max-w-xl">
              <p className="dg-section-label text-indigo-300 mb-3">{PRODUCT_NAME} app · {MOBILE_APPS.status}</p>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                {MOBILE_APPS.headline}
              </h2>
              <p className="mt-4 text-lg text-slate-300 leading-relaxed">{MOBILE_APPS.subhead}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                {MOBILE_APPS.platforms.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3 rounded-xl bg-white/10 backdrop-blur border border-white/15 px-4 py-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                      {p.id === "android" ? (
                        <IconAndroid className="h-5 w-5" />
                      ) : (
                        <IconApple className="h-5 w-5" />
                      )}
                    </span>
                    <div>
                      <p className="font-bold text-sm">{p.name}</p>
                      <p className="text-xs text-slate-400">
                        {p.store} · {p.note}
                      </p>
                    </div>
                    <span className="ml-2 rounded-full bg-amber-400/20 text-amber-200 text-[10px] font-bold uppercase px-2 py-0.5">
                      Soon
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-sm text-slate-400">
                {MOBILE_APPS.notifyCta}{" "}
                <Link href="/contact" className="text-blue-300 font-semibold hover:text-white underline underline-offset-2">
                  Contact us
                </Link>{" "}
                or email{" "}
                <a href={`mailto:${MOBILE_APPS.notifyEmail}`} className="text-blue-300 hover:text-white">
                  {MOBILE_APPS.notifyEmail}
                </a>
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:max-w-lg flex-1">
              {MOBILE_APPS.features.map((f) => (
                <div
                  key={f.title}
                  className="rounded-xl bg-white/5 border border-white/10 p-4 hover:bg-white/10 transition-colors"
                >
                  <p className="text-lg mb-1">{f.icon}</p>
                  <p className="font-bold text-sm text-white">{f.title}</p>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
