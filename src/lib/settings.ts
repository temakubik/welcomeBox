import fs from "node:fs";
import path from "node:path";

const dataDir = path.join(process.cwd(), "data");
const settingsPath = path.join(dataDir, "settings.json");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

export type Settings = {
  telegram: {
    botToken: string;
    chatId: string;
  };
  googleSheets: {
    enabled: boolean;
    spreadsheetId: string;
    clientEmail: string;
    privateKey: string;
    webhookUrl: string;
  };
};

const defaultSettings: Settings = {
  telegram: {
    botToken: "",
    chatId: "",
  },
  googleSheets: {
    enabled: false,
    spreadsheetId: "",
    clientEmail: "",
    privateKey: "",
    webhookUrl: "",
  },
};

export function getSettings(): Settings {
  try {
    if (!fs.existsSync(settingsPath)) {
      return defaultSettings;
    }
    const data = fs.readFileSync(settingsPath, "utf-8");
    const parsed = JSON.parse(data);
    
    // Merge with defaults to ensure all fields exist
    return {
      telegram: { ...defaultSettings.telegram, ...(parsed.telegram || {}) },
      googleSheets: { ...defaultSettings.googleSheets, ...(parsed.googleSheets || {}) },
    };
  } catch (error) {
    return defaultSettings;
  }
}

export function saveSettings(settings: Settings) {
  fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2), "utf-8");
}
