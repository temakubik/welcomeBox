import { NextResponse } from "next/server";
import { deleteLeads } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json().catch(() => null);

    const idsValue =
      body && typeof body === "object" && "ids" in body
        ? (body as { ids?: unknown }).ids
        : undefined;

    const ids = Array.isArray(idsValue)
      ? idsValue.map((x) => Number(x)).filter((n) => Number.isFinite(n))
      : [];

    if (ids.length === 0) {
      return NextResponse.json({ error: "No ids provided" }, { status: 400 });
    }

    const removed = deleteLeads(ids);

    return NextResponse.json({ ok: true, removed });
  } catch {
    return NextResponse.json({ error: "Failed to bulk delete" }, { status: 500 });
  }
}
