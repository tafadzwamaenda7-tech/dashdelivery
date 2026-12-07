import type { RuntimeEnv } from "../env";
import { getDb } from "../db/client";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

export async function consumeLoginAttempt(env: RuntimeEnv, key: string): Promise<boolean> {
  const db = getDb(env);
  const now = Date.now();
  const safeKey = key.replaceAll("'", "''");
  const result = await db.run(
    `SELECT attempts, window_started_at FROM rate_limit_buckets WHERE key = '${safeKey}'`,
  );
  const row = result.results[0] as { attempts?: number; window_started_at?: number } | undefined;
  if (!row || now - Number(row.window_started_at) >= WINDOW_MS) {
    await db.run(
      `INSERT INTO rate_limit_buckets (key, attempts, window_started_at) VALUES ('${safeKey}', 1, ${now}) ON CONFLICT(key) DO UPDATE SET attempts = 1, window_started_at = ${now}`,
    );
    return true;
  }
  if (Number(row.attempts) >= MAX_ATTEMPTS) return false;
  await db.run(`UPDATE rate_limit_buckets SET attempts = attempts + 1 WHERE key = '${safeKey}'`);
  return true;
}
