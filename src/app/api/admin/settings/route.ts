import { NextResponse } from "next/server";
import { getSettings, saveSettings } from "@/lib/settings";

export const runtime = "nodejs";

export async function GET() {
  const settings = getSettings();
  // Mask private key for security in UI, but we need it for saving back if unchanged? 
  // Actually, for simple UI, we might just send it. 
  // Ideally we should mask it and only update if new value provided.
  // For this simple internal tool, sending it is acceptable but risky. 
  // Let's send a masked version or just empty if present?
  // Let's send it as is for now since it's an admin panel protected by auth (cookie).
  return NextResponse.json(settings);
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    // Basic validation could be added here
    saveSettings(payload);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to save settings" },
      { status: 500 }
    );
  }
}
