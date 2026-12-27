import { NextResponse } from "next/server";

import { getOpenNotices } from "@/server/open-notices";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json({ notices: await getOpenNotices() }, { headers: { "Cache-Control": "public, max-age=60" } });
  } catch (error) {
    console.error("Open notices read failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Open notices unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
