import { listLeads, type LeadRow } from "@/lib/db";
import { cookies } from "next/headers";
import { AdminLogin } from "@/components/admin-login";
import { logout } from "@/app/admin/actions";
import { AdminContent } from "@/components/admin-content";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");

  if (session?.value !== "true") {
    return <AdminLogin />;
  }

  let leads: LeadRow[] = [];
  let errorMessage = "";

  try {
    leads = listLeads().sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  } catch (error) {
    errorMessage = "Ошибка чтения базы данных";
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12 border-b border-[#2D2833] pb-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#666]">
                Admin
              </span>
              <span className="text-[var(--electric-blue)]">Panel</span>
            </h1>
            <p className="text-[var(--text-secondary)] font-mono text-sm tracking-widest uppercase">
              Welcome Box Management v0.1.1
            </p>
          </div>
          <form action={logout}>
            <button className="text-[var(--text-secondary)] hover:text-white transition-colors text-xs font-mono uppercase tracking-widest border border-[#2D2833] px-4 py-2 hover:border-white">
              [ Logout ]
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
          <AdminContent initialLeads={leads} />
        )}
      </div>
    </div>
  );
}
