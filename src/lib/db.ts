import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const databasePath =
  process.env.DATABASE_PATH ??
  path.join(process.cwd(), "data", "welcome-box.db");

fs.mkdirSync(path.dirname(databasePath), { recursive: true });

const db = new Database(databasePath);
db.pragma("journal_mode = WAL");

db.exec(`
  create table if not exists leads (
    id integer primary key autoincrement,
    created_at text not null default (datetime('now')),
    first_name text not null,
    last_name text not null,
    phone text not null,
    delivery_method text not null,
    hoodie_size text not null,
    tshirt_size text not null,
    source text
  );

  create index if not exists leads_created_at_idx
    on leads (created_at desc);
`);

type LeadInsert = {
  firstName: string;
  lastName: string;
  phone: string;
  deliveryMethod: string;
  hoodieSize: string;
  tshirtSize: string;
  source?: string;
};

export type LeadRow = {
  id: number;
  created_at: string;
  first_name: string;
  last_name: string;
  phone: string;
  delivery_method: string;
  hoodie_size: string;
  tshirt_size: string;
  source: string | null;
};

const insertStatement = db.prepare(`
  insert into leads (
    first_name,
    last_name,
    phone,
    delivery_method,
    hoodie_size,
    tshirt_size,
    source
  ) values (
    @firstName,
    @lastName,
    @phone,
    @deliveryMethod,
    @hoodieSize,
    @tshirtSize,
    @source
  )
`);

const listStatement = db.prepare(`
  select id,
         created_at,
         first_name,
         last_name,
         phone,
         delivery_method,
         hoodie_size,
         tshirt_size,
         source
    from leads
   order by created_at desc
   limit @limit
`);

export function insertLead(input: LeadInsert) {
  insertStatement.run({
    ...input,
    source: input.source ?? null,
  });
}

export function listLeads(limit = 200): LeadRow[] {
  return listStatement.all({ limit }) as LeadRow[];
}
