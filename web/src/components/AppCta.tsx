import Link from "next/link";

export function AppCta({ variant = "default" }: { variant?: "default" | "compact" }) {
  if (variant === "compact") {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-300">Coming soon</p>
          <p className="font-bold text-lg mt-1">Want continuous protection?</p>
          <p className="text-sm text-slate-300 mt-2 leading-relaxed">
            Planned: Scam Mode, family alerts &amp; caller screening — coming to Android &amp; iOS.
          </p>
          <Link
            href="/about"
            className="inline-block mt-4 text-sm font-semibold text-blue-300 hover:text-white transition-colors"
          >
            Learn more →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-8 sm:p-12 lg:p-14 text-white shadow-2xl shadow-blue-600/25">
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-teal-400/10 rounded-full translate-y-1/2 -translate-x-1/4" />
      <div className="relative grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <p className="text-blue-200 text-sm font-bold uppercase tracking-widest">Coming to Android &amp; iOS</p>
          <h3 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">Protect your whole family</h3>
          <p className="mt-4 text-blue-100 text-lg leading-relaxed max-w-lg">
            Planned for mobile apps: Scam Mode panic button, trusted contact alerts, and caller
            screening — subject to change before launch.
          </p>
        </div>
        <div>
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur px-5 py-3 text-sm font-semibold border border-white/20">
              ▶ Google Play — soon
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur px-5 py-3 text-sm font-semibold border border-white/20">
              App Store — soon
            </span>
          </div>
          <Link
            href="/about"
            className="inline-block mt-6 text-sm font-semibold text-blue-200 hover:text-white underline underline-offset-4 transition-colors"
          >
            Learn more about Digital Guardian →
          </Link>
        </div>
      </div>
    </div>
  );
}
