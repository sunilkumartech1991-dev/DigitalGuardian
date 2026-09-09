"use client";

import { useEffect, useRef, useState } from "react";
import { formatCount } from "@/lib/content";

const SESSION_KEY = "dg_session_id";
const VISIT_RECORDED_KEY = "dg_visit_recorded";

function getSessionId(): string {
  let id = sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

async function fetchStatsOnly(): Promise<{ visitor_count: number; checks_completed: number } | null> {
  const res = await fetch("/api/stats", { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

async function recordVisit(sessionId: string): Promise<{ visitor_count: number; checks_completed: number } | null> {
  const res = await fetch("/api/stats/visit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId }),
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export function VisitorCounter({
  className = "",
  theme = "light",
}: {
  className?: string;
  theme?: "light" | "dark";
}) {
  const [visitors, setVisitors] = useState<number | null>(null);
  const [checks, setChecks] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    async function load() {
      try {
        const alreadyRecorded = sessionStorage.getItem(VISIT_RECORDED_KEY) === "1";
        const sessionId = getSessionId();

        const stats = alreadyRecorded
          ? await fetchStatsOnly()
          : await recordVisit(sessionId);

        if (stats) {
          if (!alreadyRecorded) sessionStorage.setItem(VISIT_RECORDED_KEY, "1");
          setVisitors(stats.visitor_count);
          setChecks(stats.checks_completed);
        } else if (!alreadyRecorded) {
          const fallback = await fetchStatsOnly();
          if (fallback) {
            setVisitors(fallback.visitor_count);
            setChecks(fallback.checks_completed);
          }
        }
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const isDark = theme === "dark";

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border px-4 py-2.5 text-sm ${
        isDark
          ? "border-slate-700 bg-slate-800/80"
          : "border-emerald-200/80 bg-emerald-50/80"
      } ${className}`}
      aria-live="polite"
    >
      {visitors === null && !loading ? (
        <span className={`font-medium ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          Community stats unavailable
        </span>
      ) : (
        <>
          <span className={`inline-flex items-center gap-2 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
            <span className="relative flex h-2.5 w-2.5">
              {!loading && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              )}
              <span
                className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                  loading ? "bg-slate-300 animate-pulse" : "bg-emerald-500"
                }`}
              />
            </span>
            <span>
              <strong className={`font-black tabular-nums text-base ${isDark ? "text-white" : "text-slate-900"}`}>
                {loading ? "…" : formatCount(visitors ?? 0)}
              </strong>{" "}
              <span className="font-medium">visitors</span>
            </span>
          </span>
          <span className={`hidden sm:inline ${isDark ? "text-slate-600" : "text-emerald-300"}`}>|</span>
          <span className={isDark ? "text-slate-300" : "text-slate-700"}>
            <strong className={`font-black tabular-nums text-base ${isDark ? "text-white" : "text-slate-900"}`}>
              {loading ? "…" : formatCount(checks ?? 0)}
            </strong>{" "}
            <span className="font-medium">checks run</span>
          </span>
        </>
      )}
    </div>
  );
}
