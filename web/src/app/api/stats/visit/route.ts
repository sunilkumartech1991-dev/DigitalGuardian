import { NextResponse } from "next/server";
import { getLocalStats, recordLocalVisit } from "@/lib/stats-store";

const BACKEND = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5080/api/v1";

export async function POST(request: Request) {
  let sessionId = "";
  try {
    const body = (await request.json()) as { sessionId?: string };
    sessionId = body.sessionId ?? "";
  } catch {
    /* empty body ok */
  }

  try {
    const res = await fetch(`${BACKEND}/public/stats/visit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
      cache: "no-store",
    });
    if (res.ok) {
      return NextResponse.json(await res.json());
    }
  } catch {
    /* backend unavailable */
  }

  return NextResponse.json(recordLocalVisit(sessionId));
}
