/* ============================================
   TradeVerse — Drizzle DB Client (SQLite)
   ============================================ */

import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";
import path from "path";

const DB_PATH = path.join(process.cwd(), "tradeverse.db");

const sqlite = new Database(DB_PATH);
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("foreign_keys = ON");

// Ensure users.phone column exists for mobile number authentication
try {
  const columns = sqlite.prepare("PRAGMA table_info(users)").all() as Array<{ name: string }>;
  if (columns.length > 0 && !columns.some((col) => col.name === "phone")) {
    sqlite.exec("ALTER TABLE users ADD COLUMN phone TEXT");
  }
  if (columns.length > 0) {
    sqlite
      .prepare("UPDATE users SET phone = ? WHERE email = ? AND (phone IS NULL OR phone = '')")
      .run("+919000400701", "buyer@tradeverse.com");
  }
} catch {
  // Ignore when database tables have not been initialized yet
}

export const db = drizzle(sqlite, { schema });
export { schema };
