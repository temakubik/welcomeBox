"use client";

import { useState, useEffect } from "react";
import type { Settings } from "@/lib/settings";

export function SettingsForm() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => res.json())
      .then((data) => {
        setSettings(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load settings", err);
        setLoading(false);
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;

    setSaving(true);
    setMessage("");

    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        setMessage("Settings saved successfully!");
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Failed to save settings.");
      }
    } catch (error) {
      setMessage("Error saving settings.");
    } finally {
      setSaving(false);
    }
  };

  const updateTelegram = (field: keyof Settings["telegram"], value: string) => {
    if (!settings) return;
    setSettings({
      ...settings,
      telegram: { ...settings.telegram, [field]: value },
    });
  };

  const updateGoogle = (field: keyof Settings["googleSheets"], value: any) => {
    if (!settings) return;
    setSettings({
      ...settings,
      googleSheets: { ...settings.googleSheets, [field]: value },
    });
  };

  if (loading) return <div className="text-[var(--text-secondary)]">Loading settings...</div>;
  if (!settings) return <div className="text-red-400">Error loading settings.</div>;

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl">
      <div className="border border-[#2D2833] bg-[#0A090E] p-6 rounded-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="material-symbols-outlined text-[var(--electric-blue)]">send</span>
          <h2 className="text-lg font-bold text-white uppercase tracking-wider">Telegram Notifications</h2>
        </div>
        
        <div className="space-y-4">
          <div className="group">
            <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-2">
              Bot Token
            </label>
            <input
              type="password"
              className="w-full bg-[#050408] border border-[#2D2833] rounded-sm p-3 text-white focus:border-[var(--electric-blue)] outline-none transition-colors font-mono text-sm"
              value={settings.telegram.botToken}
              onChange={(e) => updateTelegram("botToken", e.target.value)}
              placeholder="123456789:ABCdefGhI..."
            />
          </div>
          <div className="group">
            <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-2">
              Chat ID
            </label>
            <input
              type="text"
              className="w-full bg-[#050408] border border-[#2D2833] rounded-sm p-3 text-white focus:border-[var(--electric-blue)] outline-none transition-colors font-mono text-sm"
              value={settings.telegram.chatId}
              onChange={(e) => updateTelegram("chatId", e.target.value)}
              placeholder="-100123456789"
            />
            <p className="text-[10px] text-[var(--text-secondary)] mt-1">
              Add bot to group/channel or start private chat. Use @userinfobot to get ID.
            </p>
          </div>
        </div>
      </div>

      <div className="border border-[#2D2833] bg-[#0A090E] p-6 rounded-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#23A852]">table_chart</span>
            <h2 className="text-lg font-bold text-white uppercase tracking-wider">Google Sheets Integration</h2>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <span className="text-xs uppercase tracking-widest text-[var(--text-secondary)]">Enabled</span>
            <input
              type="checkbox"
              checked={settings.googleSheets.enabled}
              onChange={(e) => updateGoogle("enabled", e.target.checked)}
              className="w-4 h-4 accent-[var(--electric-blue)]"
            />
          </label>
        </div>

        {settings.googleSheets.enabled && (
          <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="group">
              <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-2">
                Spreadsheet ID
              </label>
              <input
                type="text"
                className="w-full bg-[#050408] border border-[#2D2833] rounded-sm p-3 text-white focus:border-[var(--electric-blue)] outline-none transition-colors font-mono text-sm"
                value={settings.googleSheets.spreadsheetId}
                onChange={(e) => updateGoogle("spreadsheetId", e.target.value)}
                placeholder="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvEbrupQ"
              />
              <p className="text-[10px] text-[var(--text-secondary)] mt-1">
                From URL: docs.google.com/spreadsheets/d/<b>SPREADSHEET_ID</b>/edit
              </p>
            </div>
            
            <div className="group">
              <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-2">
                Service Account Email
              </label>
              <input
                type="text"
                className="w-full bg-[#050408] border border-[#2D2833] rounded-sm p-3 text-white focus:border-[var(--electric-blue)] outline-none transition-colors font-mono text-sm"
                value={settings.googleSheets.clientEmail}
                onChange={(e) => updateGoogle("clientEmail", e.target.value)}
                placeholder="service-account@project.iam.gserviceaccount.com"
              />
              <p className="text-[10px] text-[var(--text-secondary)] mt-1">
                Share your spreadsheet with this email with 'Editor' access.
              </p>
            </div>

            <div className="group">
              <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-2">
                Private Key
              </label>
              <textarea
                className="w-full bg-[#050408] border border-[#2D2833] rounded-sm p-3 text-white focus:border-[var(--electric-blue)] outline-none transition-colors font-mono text-xs h-32"
                value={settings.googleSheets.privateKey}
                onChange={(e) => updateGoogle("privateKey", e.target.value)}
                placeholder="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC..."
              />
              <p className="text-[10px] text-[var(--text-secondary)] mt-1">
                Copy the full private key from your service account JSON file.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <p className={`text-sm ${message.includes("Error") ? "text-red-400" : "text-green-400"}`}>
          {message}
        </p>
        <button
          type="submit"
          disabled={saving}
          className="bg-[var(--electric-blue)] text-white px-8 py-3 text-sm font-mono font-bold uppercase tracking-wider hover:bg-[var(--electric-blue-hover)] transition-all rounded-sm shadow-[0_4px_20px_rgba(123,54,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? "Saving..." : "Save Configuration"}
        </button>
      </div>
    </form>
  );
}
