import { listLeads, type LeadRow } from "@/lib/db";

export const dynamic = "force-dynamic";

async function getLeads() {
  return listLeads(200);
}

export default async function AdminPage() {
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
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-2xl font-bold uppercase tracking-widest">
            CRM / Заявки
          </h1>
          <p className="text-[11px] text-[#666] uppercase tracking-widest">
            Welcome Box Internal Queue
          </p>
        </div>

        {errorMessage ? (
          <div className="border border-[#222] bg-[#111] p-4 text-[11px] uppercase tracking-widest text-[#ff9090]">
            {errorMessage}
            <div className="mt-2 text-[#666] normal-case">
              Проверь `DATABASE_PATH` и права на запись.
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#1f1f1f] bg-[#0d0d0d]">
            <table className="min-w-[900px] text-[11px]">
              <thead>
                <tr>
                  <th>Дата</th>
                  <th>Сотрудник</th>
                  <th>Телефон</th>
                  <th>Доставка</th>
                  <th>Худи</th>
                  <th>Футболка</th>
                  <th>Источник</th>
                </tr>
              </thead>
              <tbody className="text-[#bbb]">
                {leads.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-6 text-center text-[#555]">
                      Заявок пока нет.
                    </td>
                  </tr>
                ) : (
                  leads.map((lead) => (
                    <tr key={lead.id}>
                      <td>{new Date(lead.created_at).toLocaleString("ru-RU")}</td>
                      <td>
                        {lead.first_name} {lead.last_name}
                      </td>
                      <td>{lead.phone}</td>
                      <td className="uppercase">{lead.delivery_method}</td>
                      <td>{lead.hoodie_size}</td>
                      <td>{lead.tshirt_size}</td>
                      <td>{lead.source ?? "-"}</td>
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
