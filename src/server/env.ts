import type { D1Database } from "@cloudflare/workers-types";

export type RuntimeEnv = {
  DB?: D1Database;
  SESSION_SECRET?: string;
  NODE_ENV?: string;
};

export type RequestContext = {
  env: RuntimeEnv;
};

export function requireDatabase(env: RuntimeEnv): D1Database {
  if (!env.DB) {
    throw new Error(
      "D1 database binding DB is not configured. Add the DB binding to wrangler.toml and run the Worker through Wrangler; Vite alone does not provide Cloudflare D1 bindings.",
    );
  }

  return env.DB;
}

export function requireSessionSecret(env: RuntimeEnv): string {
  const secret = env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must be configured with at least 32 characters");
  }

  return secret;
}
