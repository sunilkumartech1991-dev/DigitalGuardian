const MOCK = {
  low: {
    risk_level: "low" as const,
    risk_score: 18,
    scam_category: undefined,
    detected_signals: [] as string[],
    do_not: [] as string[],
    recommended_actions: ["Stay cautious and verify independently", "Do not share OTP with anyone"],
    confidence_note: "Analysis uses deterministic rules only (no AI guessing). We cannot confirm this is 100% safe.",
  },
  critical: {
    risk_level: "critical" as const,
    risk_score: 94,
    scam_category: "Government impersonation",
    detected_signals: [
      "Government impersonation",
      "Threat of arrest",
      "Urgency pressure",
      "Payment demand",
      "Video call coercion",
    ],
    do_not: [
      "Transfer money",
      "Share OTP",
      "Share your screen",
      "Install remote-access software",
      "Stay on the video call",
    ],
    recommended_actions: [
      "End the call immediately",
      "Contact someone you trust",
      "Preserve evidence",
      "Report at cybercrime.gov.in",
    ],
    confidence_note: "Strong scam indicators detected. Treat as high risk.",
  },
};

export default async function WireframeResult({
  searchParams,
}: {
  searchParams: Promise<{ level?: string }>;
}) {
  const { level = "critical" } = await searchParams;
  const data = level === "low" ? MOCK.low : MOCK.critical;
  const colors =
    data.risk_level === "low"
      ? "bg-emerald-50 border-emerald-300"
      : "bg-red-50 border-red-400";

  return (
    <div className="min-h-screen bg-zinc-200 p-6">
      <p className="text-center text-xs text-zinc-500 mb-4">WIREFRAME — Result Card</p>
      <div className={`mx-auto max-w-md rounded-xl border-2 p-6 ${colors}`}>
        <p className="text-sm font-bold uppercase">{data.risk_level} risk</p>
        <p className="text-3xl font-bold">Score: {data.risk_score}/100</p>
        <p className="font-semibold mt-2">{data.scam_category}</p>
        {data.detected_signals.length > 0 && (
          <ul className="mt-4 list-disc pl-5 text-sm">
            {data.detected_signals.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}
        {data.do_not.length > 0 && (
          <div className="mt-4">
            <p className="font-bold">DO NOT</p>
            {data.do_not.map((d) => (
              <p key={d} className="text-sm">
                ❌ {d}
              </p>
            ))}
          </div>
        )}
        {data.risk_level === "critical" && (
          <button className="mt-6 w-full rounded-lg bg-red-600 py-3 font-bold text-white">
            🚨 OPEN SCAM MODE
          </button>
        )}
      </div>
    </div>
  );
}
