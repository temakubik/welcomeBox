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

    // For debugging: log the lead object
    console.log("Appending to sheet, lead data:", JSON.stringify(lead, null, 2));

    const fullName = [lead.last_name, lead.first_name, lead.middle_name]
      .filter(Boolean)
      .join(" ");
    
    console.log("Constructed fullName:", fullName);

    const values = [
      [
        new Date(lead.created_at).toLocaleString("ru-RU"), // A: Отметка времени
        lead.email || "",                                  // B: Адрес электронной почты
        fullName,                                          // C: ФИО
        lead.phone,                                        // D: Телефон
        lead.delivery_method,                              // E: Выбери метод доставки
        lead.address,                                      // F: Укажи адрес удобного ПВЗ
        lead.hoodie_size,                                  // G: Размер Худи
        lead.tshirt_size,                                  // H: Размер Футболки
        lead.id,                                           // I: ID (скрытое поле для идентификации)
        lead.source || "",                                 // J: Источник
        lead.status,                                       // K: Статус
      ],
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "Sheet1!A:K", // Appending to columns A-K
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values,
      },
    });
  } catch (error) {
    console.error("Failed to append to Google Sheets:", error);
  }
}
