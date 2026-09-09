export default function WireframeScamMode() {
  return (
    <div className="min-h-screen bg-red-700 flex items-center justify-center p-4">
      <div className="w-[360px] rounded-3xl border-4 border-red-900 bg-white p-6 shadow-xl">
        <p className="text-xs text-zinc-400 text-center">WIREFRAME — Scam Mode</p>
        <h1 className="text-3xl font-black text-red-700 text-center mt-4">🚨 STOP</h1>
        <p className="text-center mt-2 font-medium">You may be in a scam. Take a breath.</p>
        <div className="mt-6 space-y-2 text-base">
          {[
            "Transfer money",
            "Share OTP",
            "Share screen",
            "Install any app",
            "Follow their instructions",
          ].map((item) => (
            <p key={item}>❌ {item}</p>
          ))}
        </div>
        <button className="w-full mt-6 rounded-xl bg-green-600 py-4 text-white font-bold">
          📞 CALL TRUSTED PERSON
        </button>
        <button className="w-full mt-2 rounded-xl border-2 py-3 font-semibold">💾 Save evidence</button>
        <button className="w-full mt-2 text-sm text-zinc-500 py-2">I&apos;m safe — exit</button>
      </div>
    </div>
  );
}
