"use client";

import { useState, useEffect } from "react";
import type { Settings } from "@/lib/settings";

const APPS_SCRIPT_SNIPPET = `function doPost(e) {
  try {
    var payload = {};

    if (e && e.postData && e.postData.contents) {
      payload = JSON.parse(e.postData.contents);
    } else if (e && e.parameter && e.parameter.payload) {
      payload = JSON.parse(e.parameter.payload);
    } else {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: 'No body' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Ответы на форму');

    if (!sheet) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: 'Sheet not found' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var fio = [payload.lastName || '', payload.firstName || '', payload.middleName || '']
      .filter(function (x) { return x && x.trim(); })
      .join(' ')
      .trim();

    var method =
      payload.deliveryMethod === 'cdek'
        ? 'СДЭК'
        : payload.deliveryMethod === 'yandex'
        ? 'Яндекс'
        : String(payload.deliveryMethod || '');

    var phone = payload.phone || '';
    if (phone && phone[0] === '+') {
      phone = "'" + phone;
    }

    var row = [
      new Date(),
      payload.email || '',
      fio,
      phone,
      method,
      payload.address || '',
      payload.hoodieSize || '',
      payload.tshirtSize || '',
      payload.id || '',
      payload.source || '',
      payload.status || ''
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}`;

export function SettingsForm() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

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
    } catch {
      setMessage("Error saving settings.");
    } finally {
      setSaving(false);
    }
  };

  const updateTelegram = <K extends keyof Settings["telegram"]>(
    field: K,
    value: Settings["telegram"][K],
  ) => {
    if (!settings) return;
    setSettings({
      ...settings,
      telegram: { ...settings.telegram, [field]: value },
    });
  };

  const updateGoogle = <K extends keyof Settings["googleSheets"]>(
    field: K,
    value: Settings["googleSheets"][K],
  ) => {
    if (!settings) return;
    setSettings({
      ...settings,
      googleSheets: { ...settings.googleSheets, [field]: value },
    });
  };

  if (loading) return <div className="text-[var(--text-secondary)]">Loading settings...</div>;
  if (!settings) return <div className="text-red-400">Error loading settings.</div>;

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(APPS_SCRIPT_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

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
                Apps Script Webhook URL
              </label>
              <input
                type="text"
                className="w-full bg-[#050408] border border-[#2D2833] rounded-sm p-3 text-white focus:border-[var(--electric-blue)] outline-none transition-colors font-mono text-xs"
                value={settings.googleSheets.webhookUrl}
                onChange={(e) => updateGoogle("webhookUrl", e.target.value)}
                placeholder="https://script.google.com/macros/s/XXXX/exec"
              />
              <p className="text-[10px] text-[var(--text-secondary)] mt-1">
                URL развернутого Web App в Apps Script.
              </p>
            </div>

            <div className="group">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  Apps Script код для Google Sheets
                </label>
                <div className="flex items-center gap-2">
                  {copied ? (
                    <span className="text-[10px] uppercase font-bold text-emerald-400">Скопировано</span>
                  ) : null}
                  <button
                    type="button"
                    onClick={copySnippet}
                    title="Скопировать скрипт"
                    className="p-1 rounded-sm border border-[#2D2833] text-[var(--text-secondary)] hover:border-[var(--electric-blue)] hover:text-white transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">content_copy</span>
                  </button>
                </div>
              </div>
              <textarea
                className="w-full bg-[#050408] border border-[#2D2833] rounded-sm p-3 text-white font-mono text-[11px] leading-snug h-80"
                readOnly
                value={APPS_SCRIPT_SNIPPET}
              />
              <p className="text-[10px] text-[var(--text-secondary)] mt-1">
                Скопируй этот код в редактор Apps Script, разверни Web App и вставь URL выше.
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
