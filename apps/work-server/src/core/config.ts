import {
  APP_ENV,
  DATABASE_URL,
  DIRECT_DATABASE_URL,
  HOST,
  JWT_EXPIRES,
  JWT_SECRET,
  PORT,
  REDIS_URL,
  SOWI_SERVICE_SECRET,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
} from "../utils/constants.js";

export type WorkEnvironment = "local" | "test" | "staging" | "production";

export interface WorkConfig {
  appEnv: WorkEnvironment;
  host: string;
  port: number;
  databaseUrl: string;
  directDatabaseUrl: string;
  jwtSecret: string;
  jwtExpires: string;
  sowiServiceSecret?: string;
  redisUrl?: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
}

export type WorkConfigOverrides = Partial<WorkConfig>;

function required(value: string | undefined, name: string): string {
  const normalized = value?.trim();
  if (!normalized) throw new Error(`Missing required Work constant: ${name}`);
  if (normalized.includes("USER:PASSWORD@HOST") || normalized.startsWith("replace-with-")) {
    throw new Error(`Work constant ${name} still contains a placeholder value`);
  }
  return normalized;
}

function optional(value: string | undefined, fallback: string): string {
  const normalized = value?.trim();
  return normalized || fallback;
}

function parsePort(value: number | undefined): number {
  const normalized = value ?? 3000;
  if (!Number.isInteger(normalized) || normalized < 1 || normalized > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
  }
  return normalized;
}

function parseEnvironment(value: string | undefined): WorkEnvironment {
  const normalized = value?.trim() || "local";
  if (!["local", "test", "staging", "production"].includes(normalized)) {
    throw new Error("APP_ENV must be local, test, staging or production");
  }
  return normalized as WorkEnvironment;
}

const STATIC_CONFIG: WorkConfig = {
  appEnv: APP_ENV,
  host: HOST,
  port: PORT,
  databaseUrl: DATABASE_URL,
  directDatabaseUrl: DIRECT_DATABASE_URL,
  jwtSecret: JWT_SECRET,
  jwtExpires: JWT_EXPIRES,
  sowiServiceSecret: SOWI_SERVICE_SECRET,
  redisUrl: REDIS_URL || undefined,
  supabaseUrl: SUPABASE_URL,
  supabaseAnonKey: SUPABASE_ANON_KEY,
};

export function loadConfig(overrides: WorkConfigOverrides = {}): WorkConfig {
  const envConfig: WorkConfigOverrides = {
    appEnv: process.env.APP_ENV as WorkEnvironment | undefined,
    host: process.env.HOST,
    port: process.env.PORT === undefined ? undefined : Number(process.env.PORT),
    databaseUrl: process.env.DATABASE_URL,
    directDatabaseUrl: process.env.DIRECT_DATABASE_URL,
    jwtSecret: process.env.JWT_SECRET,
    jwtExpires: process.env.JWT_EXPIRES,
    sowiServiceSecret: process.env.SOWI_SERVICE_SECRET,
    redisUrl: process.env.REDIS_URL,
    supabaseUrl: process.env.SUPABASE_URL,
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
  };
  const fromEnvironment = { ...STATIC_CONFIG };
  for (const [key, value] of Object.entries(envConfig)) {
    if (value !== undefined) Object.assign(fromEnvironment, { [key]: value });
  }
  const configured = { ...fromEnvironment, ...overrides };
  const jwtSecret = required(configured.jwtSecret, "JWT_SECRET");
  if (jwtSecret.length < 32) throw new Error("JWT_SECRET must contain at least 32 characters");

  return {
    appEnv: parseEnvironment(configured.appEnv),
    host: required(configured.host, "HOST"),
    port: parsePort(configured.port),
    databaseUrl: required(configured.databaseUrl, "DATABASE_URL"),
    directDatabaseUrl: required(configured.directDatabaseUrl, "DIRECT_DATABASE_URL"),
    jwtSecret,
    jwtExpires: optional(configured.jwtExpires, "1d"),
    sowiServiceSecret: configured.sowiServiceSecret?.trim() || undefined,
    redisUrl: configured.redisUrl?.trim() || undefined,
    supabaseUrl: configured.supabaseUrl.trim(),
    supabaseAnonKey: configured.supabaseAnonKey.trim(),
  };
}
