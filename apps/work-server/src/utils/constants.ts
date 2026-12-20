import { existsSync } from "node:fs";
import { resolve } from "node:path";

const localEnvFile = resolve(process.cwd(), ".env");
if (existsSync(localEnvFile)) process.loadEnvFile(localEnvFile);

function buildLocalDatabaseUrl(): string | undefined {
  const host = process.env.DB_HOST?.trim();
  const database = process.env.DB_NAME?.trim();
  const username = process.env.DB_USER?.trim();
  if (!host || !database || !username) return undefined;

  const port = process.env.DB_PORT?.trim();
  const password = process.env.DB_PASSWORD;
  const credentials = `${encodeURIComponent(username)}${password ? `:${encodeURIComponent(password)}` : ""}`;
  const url = new URL(`postgresql://${credentials}@${host}${port ? `:${port}` : ""}/${encodeURIComponent(database)}`);
  const schema = process.env.DB_SCHEMA?.trim();
  if (schema) url.searchParams.set("schema", schema);
  return url.toString();
}

/**
 * Work runtime configuration.
 *
 * Work intentionally keeps runtime configuration in this module. Keep
 * credentials in local `.env` files and never duplicate them in logs, tests or
 * documentation.
 */
export const APP_ENV = "local" as const;
export const HOST = process.env.HOST?.trim() || "127.0.0.1";
export const PORT = Number(process.env.PORT || 3002);

export const DATABASE_URL = process.env.DATABASE_URL?.trim() || buildLocalDatabaseUrl() ||
  "";
export const DIRECT_DATABASE_URL = process.env.DIRECT_DATABASE_URL?.trim() || DATABASE_URL;

export const JWT_SECRET = process.env.JWT_SECRET?.trim() || "";
export const JWT_EXPIRES = process.env.JWT_EXPIRES?.trim() || "1d";
export const SOWI_SERVICE_SECRET = process.env.SOWI_SERVICE_SECRET?.trim() || "";
export const REDIS_URL = process.env.REDIS_URL?.trim() || "";

// These legacy modules are not wired into the current API route graph.
export const SUPABASE_URL = "";
export const SUPABASE_ANON_KEY = "";
export const JWT_STORAGE_KEY = "access_token";
