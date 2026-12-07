import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";
import type { RequestContext, RuntimeEnv } from "./server/env";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

const runtimeContextMiddleware = createMiddleware().server(async ({ next, context }) => {
  const existing = (context ?? {}) as unknown as Partial<RequestContext>;
  const cloudflareEnv = (globalThis as typeof globalThis & { __env__?: RuntimeEnv }).__env__;
  return next({
    context: {
      ...existing,
      // Nitro's Cloudflare adapter exposes the Worker bindings on __env__.
      // Vite's process.env fallback is retained for non-Cloudflare development.
      env: existing.env ?? cloudflareEnv ?? (process.env as RuntimeEnv),
    },
  });
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, runtimeContextMiddleware, csrfMiddleware],
}));
