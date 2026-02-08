import { listLeads, type LeadRow } from "@/lib/db";
import { cookies } from "next/headers";
import { AdminLogin } from "@/components/admin-login";
import { logout } from "@/app/admin/actions";

export const dynamic = "force-dynamic";

async function getLeads() {
  return listLeads(200);
}

export default async function AdminPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");

  if (!session) {
    return <AdminLogin />;
  }

  let leads: LeadRow[] = [];
  let errorMessage = "";

  try {
    leads = await getLeads();
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "Не удалось подключиться к CRM.";
  }

  return (
    <div className="min-h-screen bg-[#050408] text-white font-mono">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold uppercase tracking-widest text-white">
              CRM / Заявки
            </h1>
            <p className="text-xs text-[var(--text-secondary)] uppercase tracking-widest">
              Welcome Box Internal Queue
            </p>
          </div>
          <form action={logout}>
            <button className="text-xs text-red-500 uppercase tracking-widest hover:text-red-400 transition-colors border border-red-900/30 px-4 py-2 bg-red-950/10 hover:bg-red-950/20">
              Terminate Session
            </button>
          </form>
        </div>

        {errorMessage ? (
          <div className="border border-red-900/30 bg-red-950/10 p-4 text-xs uppercase tracking-widest text-red-400">
            {errorMessage}
            <div className="mt-2 text-[var(--text-secondary)] normal-case font-mono">
              Проверь `DATABASE_PATH` и права на запись.
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#2D2833] bg-[#0A090E]">
            <table className="min-w-[900px] text-xs">
              <thead>
                <tr className="bg-[#0F0E14] border-b border-[#2D2833]">
                  <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Дата</th>
                  <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Сотрудник</th>
                  <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Телефон</th>
                  <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Доставка</th>
                  <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Худи</th>
                  <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Футболка</th>
                  <th className="py-3 px-4 text-left font-bold text-[var(--text-secondary)] uppercase tracking-wider">Источник</th>
                </tr>
              </thead>
              <tbody className="text-[var(--text-tertiary)]">
                {leads.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-[#666] uppercase tracking-widest">
                      // NO DATA FOUND //
                    </td>
                  </tr>
                ) : (
                  leads.map((lead) => (
                    <tr key={lead.id} className="border-b border-[#1A1820] hover:bg-[#0F0E14] transition-colors">
                      <td className="py-3 px-4 font-mono">{new Date(lead.created_at).toLocaleString("ru-RU")}</td>
                      <td className="py-3 px-4 font-bold text-white">
                        {lead.first_name} {lead.last_name}
                      </td>
                      <td className="py-3 px-4 font-mono text-[var(--electric-blue)]">{lead.phone}</td>
                      <td className="py-3 px-4 uppercase text-xs font-bold">
                        <span className={`px-2 py-1 rounded-sm ${lead.delivery_method === 'cdek' ? 'bg-green-900/20 text-green-400' : 'bg-yellow-900/20 text-yellow-400'}`}>
                          {lead.delivery_method}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-white">{lead.hoodie_size}</td>
                      <td className="py-3 px-4 font-mono font-bold text-white">{lead.tshirt_size}</td>
                      <td className="py-3 px-4 text-[#666]">{lead.source ?? "-"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
