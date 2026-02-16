import { NextResponse } from "next/server";
import { deleteLeads } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const ids = Array.isArray(body.ids) ? body.ids.map((x: any) => Number(x)).filter((n: any) => Number.isFinite(n)) : [];

    if (ids.length === 0) {
      return NextResponse.json({ error: "No ids provided" }, { status: 400 });
    }

    const removed = deleteLeads(ids);

    return NextResponse.json({ ok: true, removed });
  } catch (error) {
    return NextResponse.json({ error: "Failed to bulk delete" }, { status: 500 });
  }
}
