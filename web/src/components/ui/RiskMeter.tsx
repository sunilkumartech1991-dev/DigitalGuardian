import type { RiskLevel } from "@/lib/api";
import { RISK_CONFIG } from "@/lib/api";

const RISK_COLOR: Record<RiskLevel, string> = {
  low: "#10b981",
  suspicious: "#f59e0b",
  high: "#f97316",
  critical: "#ef4444",
};

export function RiskMeter({ score, level }: { score: number; level: RiskLevel }) {
  const config = RISK_CONFIG[level];
  const color = RISK_COLOR[level];
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className={`relative flex flex-col items-center ${config.text}`}>
      <div
        className={`relative dg-animate-in ${config.ring} ${level === "critical" || level === "high" ? "drop-shadow-[0_0_12px_rgba(239,68,68,0.35)]" : ""}`}
      >
        <svg width="140" height="140" className="-rotate-90">
          <circle cx="70" cy="70" r="54" fill="none" stroke="currentColor" strokeWidth="10" className="opacity-15" />
          <circle
            cx="70"
            cy="70" r="54"
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black tabular-nums">{score}</span>
          <span className="text-xs font-medium opacity-70">/ 100</span>
        </div>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-sm font-bold uppercase tracking-wide">
        <span>{config.emoji}</span> {config.label}
      </p>
    </div>
  );
}
