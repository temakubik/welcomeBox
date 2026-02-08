import { google } from "googleapis";
import { getSettings } from "./settings";
import { LeadRow } from "./db";

export async function appendToSheet(lead: LeadRow) {
  const settings = getSettings();
  const { enabled, spreadsheetId, clientEmail, privateKey } = settings.googleSheets;

  if (!enabled || !spreadsheetId || !clientEmail || !privateKey) {
    return;
  }

  try {
    // Fix private key formatting if needed (replace literal \n with actual newlines)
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
        lead.phone,
        lead.delivery_method,
        lead.address,
        lead.hoodie_size,
        lead.tshirt_size,
        lead.source || "",
      ],
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "Sheet1!A:K", // Assuming Sheet1, appending to columns A-K
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values,
      },
    });
  } catch (error) {
    console.error("Failed to append to Google Sheets:", error);
  }
}
