import { createMiddleware } from "@tanstack/react-start";
import { deleteCookie, getCookie, setCookie } from "@tanstack/react-start/server";

import type { RuntimeEnv } from "../env";

const PRODUCTION_COOKIE_NAME = "__Host-dash-session";
const LOCAL_COOKIE_NAME = "dash-session";
const MAX_AGE = 60 * 60 * 8;

function encode(value: string): string {
  return btoa(value).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function decode(value: string): string {
  return atob(value.replaceAll("-", "+").replaceAll("_", "/"));
}

async function sign(value: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return `${value}.${encode(String.fromCharCode(...new Uint8Array(signature)))}`;
}

async function verify(value: string, secret: string): Promise<string | null> {
  const separator = value.lastIndexOf(".");
  if (separator < 1) return null;
  const payload = value.slice(0, separator);
  const expected = await sign(payload, secret);
  const actualBytes = new TextEncoder().encode(value);
  const expectedBytes = new TextEncoder().encode(expected);
  if (actualBytes.length !== expectedBytes.length) return null;
  let difference = 0;
  for (let i = 0; i < actualBytes.length; i++) difference |= actualBytes[i]! ^ expectedBytes[i]!;
  return difference === 0 ? decode(payload) : null;
}

export async function createSession(userId: string, env: RuntimeEnv): Promise<void> {
  const secret = env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("SESSION_SECRET must be configured");
  const payload = encode(JSON.stringify({ userId, expiresAt: Date.now() + MAX_AGE * 1000 }));
  const secure = env.NODE_ENV === "production";
  setCookie(secure ? PRODUCTION_COOKIE_NAME : LOCAL_COOKIE_NAME, await sign(payload, secret), {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export function destroySession(env: RuntimeEnv): void {
  const secure = env.NODE_ENV === "production";
  deleteCookie(secure ? PRODUCTION_COOKIE_NAME : LOCAL_COOKIE_NAME, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
  });
}

export async function readSessionUserId(env: RuntimeEnv): Promise<string | null> {
  const secret = env.SESSION_SECRET;
  const value = getCookie(
    env.NODE_ENV === "production" ? PRODUCTION_COOKIE_NAME : LOCAL_COOKIE_NAME,
  );
  if (!secret || !value) return null;
  const payload = await verify(value, secret);
  if (!payload) return null;
  try {
    const session = JSON.parse(payload) as { userId?: string; expiresAt?: number };
    return session.userId && session.expiresAt && session.expiresAt > Date.now()
      ? session.userId
      : null;
  } catch {
    return null;
  }
}

export const authMiddleware = createMiddleware({ type: "function" }).server(
  async ({ next, context }) => {
    const currentContext = (context ?? {}) as unknown as { env: RuntimeEnv };
    const userId = await readSessionUserId(currentContext.env);
    if (!userId) throw new Response("Authentication required", { status: 401 });
    return next({ context: { ...currentContext, userId } });
  },
);
