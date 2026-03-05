import { google } from "googleapis";
import { getSettings } from "./settings";
import { LeadRow } from "./db";

export async function appendToSheet(lead: LeadRow) {
  const settings = getSettings();
  const { enabled, spreadsheetId, clientEmail, privateKey, webhookUrl } = settings.googleSheets;

  if (!enabled) {
    return;
  }

  try {
    if (webhookUrl) {
      console.log("Appending lead to Apps Script webhook", { webhookUrl, id: lead.id });
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: lead.id,
          createdAt: lead.created_at,
          status: lead.status,
          firstName: lead.first_name,
          lastName: lead.last_name,
          middleName: lead.middle_name,
          phone: lead.phone,
          email: lead.email ?? "",
          deliveryMethod: lead.delivery_method,
          address: lead.address,
          hoodieSize: lead.hoodie_size,
          tshirtSize: lead.tshirt_size,
          source: lead.source,
        }),
      });

      const preview = await response.text().catch(() => "");
      console.log("Apps Script webhook response", {
        status: response.status,
        ok: response.ok,
        preview: preview.slice(0, 120),
      });

      return;
    }

    if (!spreadsheetId || !clientEmail || !privateKey) {
      return;
    }

    const formattedKey = privateKey.replace(/\\n/g, "\n");

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: clientEmail,
        private_key: formattedKey,
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    const values = [
      [
        lead.id,
        new Date(lead.created_at).toLocaleString("ru-RU"),
        lead.status,
        lead.first_name,
        lead.last_name,
        lead.middle_name || "",
        lead.phone,
        lead.email || "",
        lead.delivery_method,
        lead.address,
        lead.hoodie_size,
        lead.tshirt_size,
        lead.source || "",
      ],
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "Sheet1!A:M", // Assuming Sheet1, appending to columns A-M
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values,
      },
    });
  } catch (error) {
    console.error("Failed to append to Google Sheets:", error);
  }
}
