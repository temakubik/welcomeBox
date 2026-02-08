"use client";

import { useState } from "react";
import { LeadRow } from "@/lib/db";
import { LeadsDashboard } from "@/app/admin/leads-dashboard";
import { SettingsForm } from "@/components/settings-form";

type AdminContentProps = {
  initialLeads: LeadRow[];
};

export function AdminContent({ initialLeads }: AdminContentProps) {
  const [activeTab, setActiveTab] = useState<"leads" | "settings">("leads");

  return (
    <div>
      <div className="flex gap-8 mb-8 border-b border-[#2D2833]">
        <button
          onClick={() => setActiveTab("leads")}
          className={`pb-4 text-sm font-bold uppercase tracking-widest transition-colors ${
            activeTab === "leads"
              ? "text-[var(--electric-blue)] border-b-2 border-[var(--electric-blue)]"
              : "text-[var(--text-secondary)] hover:text-white"
          }`}
        >
          Leads Database
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`pb-4 text-sm font-bold uppercase tracking-widest transition-colors ${
            activeTab === "settings"
              ? "text-[var(--electric-blue)] border-b-2 border-[var(--electric-blue)]"
              : "text-[var(--text-secondary)] hover:text-white"
          }`}
        >
          System Settings
        </button>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
        {activeTab === "leads" ? (
          <LeadsDashboard initialLeads={initialLeads} />
        ) : (
          <SettingsForm />
        )}
      </div>
    </div>
  );
}
