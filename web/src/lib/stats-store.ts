/** Persistent stats for web fallback — one genuine count per session, no fake seeds */

import fs from "fs";
import path from "path";

const STATS_FILE = path.join(process.cwd(), ".data", "visitor-stats.json");

type StatsData = {
  visitors: number;
  checks: number;
  sessions: string[];
};

function defaultStats(): StatsData {
  return { visitors: 0, checks: 0, sessions: [] };
}

function loadStats(): StatsData {
  try {
    const raw = fs.readFileSync(STATS_FILE, "utf-8");
    const parsed = JSON.parse(raw) as StatsData;
    return {
      visitors: Math.max(0, Number(parsed.visitors) || 0),
      checks: Math.max(0, Number(parsed.checks) || 0),
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
    };
  } catch {
    return defaultStats();
  }
}

function saveStats(data: StatsData) {
  fs.mkdirSync(path.dirname(STATS_FILE), { recursive: true });
  fs.writeFileSync(STATS_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export function getLocalStats() {
  const s = loadStats();
  return { visitor_count: s.visitors, checks_completed: s.checks };
}

export function recordLocalVisit(sessionId: string) {
  const s = loadStats();
  const id = sessionId?.trim();
  if (id && !s.sessions.includes(id)) {
    s.sessions.push(id);
    s.visitors++;
    saveStats(s);
  }
  return getLocalStats();
}

export function recordLocalCheck() {
  const s = loadStats();
  s.checks++;
  saveStats(s);
}
