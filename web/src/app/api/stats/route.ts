import { NextResponse } from "next/server";
import { getLocalStats } from "@/lib/stats-store";

const BACKEND = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5080/api/v1";

export async function GET() {
  try {
    const res = await fetch(`${BACKEND}/public/stats`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json(data);
    }
  } catch {
    /* backend unavailable — use local store */
  }
  return NextResponse.json(getLocalStats());
}
