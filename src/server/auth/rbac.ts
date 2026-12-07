import { eq } from "drizzle-orm";

import type { RequestContext } from "../env";
import { getDb } from "../db/client";
import { users } from "../db/schema";

export type PlatformRole = "CUSTOMER" | "DRIVER" | "ADMIN";

export async function requireRole(
  context: RequestContext & { userId: string },
  roles: readonly PlatformRole[],
) {
  const user = await getDb(context.env).query.users.findFirst({
    where: eq(users.id, context.userId),
  });
  if (!user || user.accountStatus !== "active")
    throw new Response("Authentication required", { status: 401 });
  if (!roles.includes(user.role)) throw new Response("Insufficient permissions", { status: 403 });
  return user;
}

export function authenticatedContext(context: unknown): RequestContext & { userId: string } {
  return context as RequestContext & { userId: string };
}
