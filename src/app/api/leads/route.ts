import { NextResponse } from "next/server";
import { insertLead, type LeadInput, listLeads } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { appendToSheet } from "@/lib/google-sheets";

export const runtime = "nodejs";

async function sendTelegramNotification(lead: LeadInput) {
  const settings = getSettings();
  const token = settings.telegram.botToken || process.env.TELEGRAM_BOT_TOKEN;
  const chatId = settings.telegram.chatId || process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn("Telegram credentials not set");
    return;
  }

  const message = `
📦 <b>New Welcome Box Request</b>

👤 <b>User:</b> ${lead.lastName} ${lead.firstName} ${lead.middleName ? lead.middleName + " " : ""}
📞 <b>Phone:</b> ${lead.phone}
✉️ <b>Email:</b> ${lead.email}
🚚 <b>Delivery:</b> ${lead.deliveryMethod}
📍 <b>Address:</b> ${lead.address}
👕 <b>Sizes:</b> Hoodie ${lead.hoodieSize} / T-Shirt ${lead.tshirtSize}
`;

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
      }),
    });
  } catch (error) {
    console.error("Failed to send Telegram notification:", error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("Received lead body:", JSON.stringify(body, null, 2));

    if (
      !body.firstName ||
      !body.phone ||
      !body.email ||
      !body.deliveryMethod ||
      !body.hoodieSize ||
      !body.tshirtSize
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const leadInput: LeadInput = {
      firstName: body.firstName,
      lastName: body.lastName,
      middleName: body.middleName,
      phone: body.phone,
      email: body.email,
      deliveryMethod: body.deliveryMethod,
      address: body.address,
      hoodieSize: body.hoodieSize,
      tshirtSize: body.tshirtSize,
      source: body.source,
    };

    const newLead = insertLead(leadInput);

    // Run async tasks (notifications/sheets) without blocking response
    // Using Promise.allSettled to ensure one failure doesn't stop others
    (async () => {
      await Promise.allSettled([
        sendTelegramNotification(leadInput),
        appendToSheet(newLead)
      ]);
    })();

    return NextResponse.json({ ok: true, id: newLead.id });
  } catch (error) {
    console.error("Error creating lead:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
