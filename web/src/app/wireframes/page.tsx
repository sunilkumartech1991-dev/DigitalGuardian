import Link from "next/link";

const SCREENS = [
  { id: "message", title: "WF-1: Check Message", href: "/check/message" },
  { id: "url", title: "WF-2: Check URL", href: "/check/url" },
  { id: "screenshot", title: "WF-3: Check Screenshot", href: "/check/screenshot" },
  { id: "result-low", title: "WF-4a: Result — Low", href: "/wireframes/result?level=low" },
  { id: "result-critical", title: "WF-4b: Result — Critical", href: "/wireframes/result?level=critical" },
  { id: "home", title: "WF-5: Mobile Home", href: "/wireframes/mobile-home" },
  { id: "scam-mode", title: "WF-6: Scam Mode", href: "/wireframes/scam-mode" },
];

export default function WireframesIndex() {
  return (
    <div className="min-h-screen bg-zinc-100 p-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-bold mb-2">Wireframes</h1>
        <p className="text-slate-600 mb-8">Low-fi interactive previews for design review.</p>
        <ul className="space-y-3">
          {SCREENS.map((s) => (
            <li key={s.id}>
              <Link href={s.href} className="block rounded-lg border bg-white p-4 hover:border-blue-400">
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-slate-500">
          Spec: <code>docs/design/wireframes.md</code>
        </p>
      </div>
    </div>
  );
}
