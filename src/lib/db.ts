import fs from "node:fs";
import path from "node:path";

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "leads.json");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify([]), "utf-8");
}

export type LeadInput = {
  firstName: string;
  lastName: string;
  middleName?: string;
  phone: string;
  email: string;
  deliveryMethod: string;
  hoodieSize: string;
  tshirtSize: string;
  address: string;
  source?: string;
  status?: string;
};

export type LeadRow = {
  id: number;
  created_at: string;
  first_name: string;
  last_name: string;
  middle_name: string | null;
  phone: string;
  email: string | null;
  delivery_method: string;
  address: string;
  hoodie_size: string;
  tshirt_size: string;
  source: string | null;
  status: string;
};

function readDb(): LeadRow[] {
  try {
    const data = fs.readFileSync(dbPath, "utf-8");
    return JSON.parse(data) as LeadRow[];
  } catch (error) {
    return [];
  }
}

function writeDb(data: LeadRow[]) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf-8");
}

export function insertLead(input: LeadInput): LeadRow {
  const leads = readDb();
  const newLead: LeadRow = {
    id: leads.length > 0 ? Math.max(...leads.map((l) => l.id)) + 1 : 1,
    created_at: new Date().toISOString(),
    first_name: input.firstName,
    last_name: input.lastName,
    middle_name: input.middleName ?? null,
    phone: input.phone,
    email: input.email ?? null,
    delivery_method: input.deliveryMethod,
    address: input.address,
    hoodie_size: input.hoodieSize,
    tshirt_size: input.tshirtSize,
    source: input.source ?? null,
    status: input.status ?? "new",
  };

  // Add to beginning (descending order by default)
  leads.unshift(newLead);
  writeDb(leads);
  
  return newLead;
}

export function listLeads(limit = 200): LeadRow[] {
  const leads = readDb();
  // Sort desc by date just in case
  return leads
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )
    .slice(0, limit);
}

export function updateLeadStatus(id: number, status: string) {
  const leads = readDb();
  const index = leads.findIndex((l) => l.id === id);
  if (index !== -1) {
    leads[index].status = status;
    writeDb(leads);
    return true;
  }
  return false;
}

export function deleteLead(id: number) {
  const leads = readDb();
  const index = leads.findIndex((l) => l.id === id);
  if (index === -1) {
    return false;
  }
  leads.splice(index, 1);
  writeDb(leads);
  return true;
}

export function deleteLeads(ids: number[]): number {
  if (!Array.isArray(ids) || ids.length === 0) return 0;
  const idSet = new Set(ids.map((n) => Number(n)));
  const leads = readDb();
  const filtered = leads.filter((l) => !idSet.has(l.id));
  const removed = leads.length - filtered.length;
  if (removed > 0) {
    writeDb(filtered);
  }
  return removed;
}
