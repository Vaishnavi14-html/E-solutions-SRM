import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const databasePath = process.env.DB_PATH || path.resolve(here, "../data/projects.sqlite");
if (databasePath !== ":memory:") fs.mkdirSync(path.dirname(databasePath), { recursive: true });
const db = new Database(databasePath);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL CHECK(length(name) BETWEEN 3 AND 160),
    owner TEXT NOT NULL CHECK(length(owner) BETWEEN 1 AND 100),
    business_unit TEXT NOT NULL CHECK(length(business_unit) BETWEEN 1 AND 100),
    category TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'planned'
      CHECK(status IN ('planned','initiation','in_progress','on_hold','completed','cancelled')),
    currency TEXT NOT NULL DEFAULT 'INR' CHECK(currency IN ('INR','USD','EUR','GBP')),
    budget_amount REAL NOT NULL DEFAULT 0 CHECK(budget_amount >= 0),
    start_date TEXT,
    target_date TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

export default db;
