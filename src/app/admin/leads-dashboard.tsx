"use client";

import { useState } from "react";
import { LeadRow } from "@/lib/db";
import { useRouter } from "next/navigation";

type LeadsDashboardProps = {
  initialLeads: LeadRow[];
};

export function LeadsDashboard({ initialLeads }: LeadsDashboardProps) {
  const [leads, setLeads] = useState(initialLeads);
  const [viewMode, setViewMode] = useState<"table" | "card">("table");
  const [updating, setUpdating] = useState<number | null>(null);
  const [selected, setSelected] = useState<number[]>([]);
  const router = useRouter();

  const updateStatus = async (id: number, status: string) => {
    setUpdating(id);
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l.id === id ? { ...l, status } : l))
        );
        router.refresh();
      }
    } catch (error) {
      console.error("Failed to update status", error);
    } finally {
      setUpdating(null);
    }
  };

  const toggleSelected = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selected.length === leads.length) {
      setSelected([]);
    } else {
      setSelected(leads.map((l) => l.id));
    }
  };

  const bulkDelete = async () => {
    if (selected.length === 0) return;
    const confirmed = window.confirm(`Удалить выбранные (${selected.length}) заявки без возможности восстановления?`);
    if (!confirmed) return;
    try {
      const res = await fetch(`/api/leads/bulk-delete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selected }),
      });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => !selected.includes(l.id)));
        setSelected([]);
        router.refresh();
      }
    } catch (error) {
      console.error("Failed to bulk delete", error);
    }
  };

  const deleteLeadById = async (id: number) => {
    const confirmed = window.confirm("Удалить заявку без возможности восстановления?");
    if (!confirmed) {
      return;
    }
    setUpdating(id);
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => l.id !== id));
        router.refresh();
      }
    } catch (error) {
      console.error("Failed to delete lead", error);
    } finally {
      setUpdating(null);
    }
  };

  const statusOptions = [
    { value: "new", label: "Новый", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
    { value: "in_progress", label: "В работе", color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
    { value: "shipped", label: "Отправлен", color: "bg-green-500/20 text-green-400 border-green-500/30" },
    { value: "cancelled", label: "Отменен", color: "bg-red-500/20 text-red-400 border-red-500/30" },
  ];

  const getStatusColor = (status: string) => {
    return statusOptions.find((s) => s.value === status)?.color || "bg-gray-500/20 text-gray-400 border-gray-500/30";
  };

  const getStatusLabel = (status: string) => {
    return statusOptions.find((s) => s.value === status)?.label || status;
  };

  return (
    <div>
      <div className="flex justify-end mb-6 gap-2">
        <button
          onClick={() => setViewMode("table")}
          className={`p-2 rounded-sm border transition-colors ${
            viewMode === "table"
              ? "bg-[var(--electric-blue)] border-[var(--electric-blue)] text-white"
              : "border-[#2D2833] bg-[#0A090E] text-[var(--text-secondary)] hover:border-[var(--electric-blue)]"
          }`}
          title="Table View"
        >
          <span className="material-symbols-outlined text-xl">table_chart</span>
        </button>
        <button
          onClick={() => setViewMode("card")}
          className={`p-2 rounded-sm border transition-colors ${
            viewMode === "card"
              ? "bg-[var(--electric-blue)] border-[var(--electric-blue)] text-white"
              : "border-[#2D2833] bg-[#0A090E] text-[var(--text-secondary)] hover:border-[var(--electric-blue)]"
          }`}
          title="Card View"
        >
          <span className="material-symbols-outlined text-xl">grid_view</span>
        </button>
      </div>

      {leads.length === 0 ? (
        <div className="border border-[#2D2833] bg-[#0A090E] p-8 text-center text-[#666] uppercase tracking-widest">
          // NO DATA FOUND //
        </div>
      ) : viewMode === "table" ? (
        <div className="overflow-x-auto border border-[#2D2833] bg-[#0A090E]">
          {selected.length > 0 && (
            <div className="flex items-center justify-between p-3 border-b border-[#2D2833] bg-[#0F0E14]">
              <div className="text-xs uppercase tracking-widest text-[var(--text-secondary)]">
                Выбрано: {selected.length}
              </div>
              <button
                onClick={bulkDelete}
                className="text-[10px] uppercase font-bold text-red-400 border border-red-500/40 px-3 py-1 rounded-sm hover:bg-red-500/10"
              >
                Удалить выбранные
              </button>
            </div>
          )}
          <table className="min-w-[900px] text-xs">
            <thead>
              <tr className="bg-[#0F0E14] border-b border-[#2D2833]">
                <th className="py-3 px-4">
                  <input
                    type="checkbox"
                    className="accent-[var(--electric-blue)]"
                    checked={selected.length === leads.length && leads.length > 0}
                    onChange={toggleSelectAll}
                    aria-label="Select all"
                  />
                </th>
                <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">ID</th>
                <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Дата</th>
                <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Статус</th>
                <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Сотрудник</th>
                <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Телефон</th>
                <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Mail</th>
                <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Доставка</th>
                <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Адрес</th>
                <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Размеры</th>
                <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider text-right">Действия</th>
              </tr>
            </thead>
            <tbody className="text-[var(--text-tertiary)]">
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b border-[#1A1820] hover:bg-[#0F0E14] transition-colors">
                  <td className="py-3 px-4">
                    <input
                      type="checkbox"
                      className="accent-[var(--electric-blue)]"
                      checked={selected.includes(lead.id)}
                      onChange={() => toggleSelected(lead.id)}
                      aria-label={`Select #${lead.id}`}
                    />
                  </td>
                  <td className="py-3 px-4 font-mono text-[#666]">#{lead.id}</td>
                  <td className="py-3 px-4 font-mono">{new Date(lead.created_at).toLocaleString("ru-RU")}</td>
                  <td className="py-3 px-4">
                    <select
                      className={`text-[10px] font-bold uppercase tracking-wider bg-transparent border rounded-sm px-2 py-1 outline-none cursor-pointer ${getStatusColor(lead.status)}`}
                      value={lead.status}
                      onChange={(e) => updateStatus(lead.id, e.target.value)}
                      disabled={updating === lead.id}
                    >
                      {statusOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-[#0A090E] text-gray-300">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 px-4 font-bold text-white">
                    {lead.last_name} {lead.first_name} {lead.middle_name}
                  </td>
                  <td className="py-3 px-4 font-mono text-[var(--electric-blue)]">{lead.phone}</td>
                  <td className="py-3 px-4 font-mono text-xs text-[var(--text-secondary)]">
                    {lead.email || "—"}
                  </td>
                  <td className="py-3 px-4 uppercase text-xs font-bold">
                    <span className={`px-2 py-1 rounded-sm ${lead.delivery_method === 'cdek' ? 'bg-green-900/20 text-green-400' : 'bg-yellow-900/20 text-yellow-400'}`}>
                      {lead.delivery_method}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-white max-w-[200px] truncate" title={lead.address}>{lead.address}</td>
                  <td className="py-3 px-4 font-mono font-bold text-white">
                    H:{lead.hoodie_size} / T:{lead.tshirt_size}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => deleteLeadById(lead.id)}
                      disabled={updating === lead.id}
                      className="text-[10px] uppercase font-bold text-red-400 border border-red-500/40 px-2 py-1 rounded-sm hover:bg-red-500/10 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Удалить
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {selected.length > 0 && (
            <div className="md:col-span-2 lg:col-span-3 -mt-2 -mb-2">
              <div className="flex justify-end">
                <button
                  onClick={bulkDelete}
                  className="text-[10px] uppercase font-bold text-red-400 border border-red-500/40 px-3 py-1 rounded-sm hover:bg-red-500/10"
                >
                  Удалить выбранные ({selected.length})
                </button>
              </div>
            </div>
          )}
          {leads.map((lead) => (
            <div key={lead.id} className="border border-[#2D2833] bg-[#0A090E] p-6 rounded-sm relative group hover:border-[var(--electric-blue)] transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="accent-[var(--electric-blue)]"
                    checked={selected.includes(lead.id)}
                    onChange={() => toggleSelected(lead.id)}
                    aria-label={`Select #${lead.id}`}
                  />
                  <span className="font-mono text-xs text-[var(--text-secondary)]">#{lead.id}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => deleteLeadById(lead.id)}
                    disabled={updating === lead.id}
                    className="p-1 rounded-sm border border-red-500/40 text-red-400 hover:bg-red-500/10 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Удалить заявку"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                  <select
                    className={`text-[10px] font-bold uppercase tracking-wider bg-transparent border rounded-sm px-2 py-1 outline-none cursor-pointer ${getStatusColor(lead.status)}`}
                    value={lead.status}
                    onChange={(e) => updateStatus(lead.id, e.target.value)}
                    disabled={updating === lead.id}
                  >
                    {statusOptions.map((opt) => (
                      <option key={opt.value} value={opt.value} className="bg-[#0A090E] text-gray-300">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mb-1">
                {lead.last_name} {lead.first_name} {lead.middle_name}
              </h3>
              <p className="font-mono text-sm text-[var(--electric-blue)] mb-1">{lead.phone}</p>
              <p className="font-mono text-xs text-[var(--text-secondary)] mb-4">
                {lead.email || "Без email"}
              </p>

              <div className="space-y-3 text-sm border-t border-[#1A1820] pt-4">
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Доставка:</span>
                  <span className="uppercase font-bold text-white">{lead.delivery_method}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Размеры:</span>
                  <span className="font-mono font-bold text-white">Hoodie {lead.hoodie_size} / T-Shirt {lead.tshirt_size}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[var(--text-secondary)]">Адрес:</span>
                  <p className="text-white text-xs leading-relaxed">{lead.address}</p>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-[var(--text-secondary)] text-xs">Дата:</span>
                  <span className="font-mono text-xs text-[#666]">{new Date(lead.created_at).toLocaleString("ru-RU")}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
