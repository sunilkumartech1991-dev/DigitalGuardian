export default function WireframeMobileHome() {
  return (
    <div className="min-h-screen bg-zinc-300 flex items-center justify-center p-4">
      <div className="w-[360px] rounded-3xl border-4 border-zinc-800 bg-white p-4 shadow-xl">
        <p className="text-xs text-zinc-400 text-center mb-2">WIREFRAME — Mobile</p>
        <p className="text-sm font-medium">🛡 Digital Guardian</p>
        <p className="text-center text-sm font-bold mt-6 py-2 bg-green-50 rounded">YOU ARE PROTECTED</p>
        <button className="w-full mt-6 rounded-xl bg-blue-600 py-3 text-white font-semibold">
          🔍 Check Something
        </button>
        <div className="grid grid-cols-3 gap-2 mt-4 text-center text-xs">
          {["📞 Call", "💬 Msg", "🔗 Link", "📸 Photo", "💰 Pay", "📱 QR"].map((l) => (
            <div key={l} className="rounded border p-2">
              {l}
            </div>
          ))}
        </div>
        <button className="w-full mt-4 rounded-xl bg-red-600 py-4 text-white font-bold text-lg">
          🚨 I&apos;m IN A SCAM
        </button>
        <p className="mt-4 text-sm text-zinc-500">Recent Checks (0)</p>
      </div>
    </div>
  );
}
