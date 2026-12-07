import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";

import { normalizeTrackingReference } from "./lib/tracking";

import type { RequestContext } from "./server/env";
import { createSession, destroySession, authMiddleware } from "./server/auth/session";
import { getDb } from "./server/db/client";
import {
  users,
  services,
  customers,
  customerProfiles,
  orders,
  staffAssignments,
  driverProfiles,
  driverLocations,
  deliveryProofs,
} from "./server/db/schema";
import { hashPassword, verifyPassword } from "./server/security/password";
import { consumeLoginAttempt } from "./server/security/rate-limit";
import { createOrder, trackOrder } from "./server/services/orders";
import {
  driverOwnsOrder,
  updateOrderStatus as applyOrderStatus,
} from "./server/services/order-lifecycle";
import { authenticatedContext, requireRole } from "./server/auth/rbac";
import {
  createOrderSchema,
  deliveryProofSchema,
  driverAssignmentSchema,
  driverAvailabilitySchema,
  driverLocationSchema,
  loginSchema,
  orderStatusUpdateSchema,
  registrationSchema,
  trackingSchema,
} from "./server/validation";
import { eq } from "drizzle-orm";

const contextOf = (context: unknown) => (context as RequestContext).env;

export const listPublicServices = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const db = getDb(contextOf(context));
  return db
    .select({
      id: services.id,
      name: services.name,
      description: services.description,
      startingPrice: services.startingPrice,
      imageReference: services.imageReference,
    })
    .from(services)
    .where(eq(services.active, true));
});

export const submitOrder = createServerFn({ method: "POST" })
  .validator(createOrderSchema)
  .handler(async ({ data, context }) => createOrder(contextOf(context), data));

export const getOrderTracking = createServerFn({ method: "GET" })
  .validator(trackingSchema)
  .handler(async ({ data, context }) =>
    trackOrder(contextOf(context), normalizeTrackingReference(data.reference)),
  );

export const login = createServerFn({ method: "POST" })
  .validator(loginSchema)
  .handler(async ({ data, context }) => {
    const env = contextOf(context);
    const rateKey = `${getRequestHeader("cf-connecting-ip") ?? "unknown"}:${data.email.toLowerCase()}`;
    if (!(await consumeLoginAttempt(env, rateKey)))
      throw new Response("Too many login attempts", { status: 429 });
    const db = getDb(env);
    const user = await db.query.users.findFirst({
      where: eq(users.email, data.email.toLowerCase()),
    });
    if (!user || !(await verifyPassword(data.password, user.passwordHash)))
      throw new Response("Invalid credentials", { status: 401 });
    if (user.accountStatus !== "active") throw new Response("Account inactive", { status: 403 });
    await createSession(user.id, env);
    return { id: user.id, fullName: user.fullName, role: user.role };
  });

export const registerCustomer = createServerFn({ method: "POST" })
  .validator(registrationSchema)
  .handler(async ({ data, context }) => {
    const env = contextOf(context);
    const db = getDb(env);
    if (await db.query.users.findFirst({ where: eq(users.email, data.email) })) {
      throw new Response("An account with that email already exists", { status: 409 });
    }
    if (await db.query.customers.findFirst({ where: eq(customers.phone, data.phone) })) {
      throw new Response("An account with that phone number already exists", { status: 409 });
    }
    const customerId = crypto.randomUUID();
    const userId = crypto.randomUUID();
    const now = new Date();
    await db.batch([
      db.insert(customers).values({
        id: customerId,
        name: data.fullName,
        phone: data.phone,
        email: data.email,
        createdAt: now,
      }),
      db.insert(users).values({
        id: userId,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        passwordHash: await hashPassword(data.password),
        role: "CUSTOMER",
        accountStatus: "active",
        createdAt: now,
      }),
      db.insert(customerProfiles).values({ userId, customerId, notificationPreference: "both" }),
    ]);
    await createSession(userId, env);
    return { id: userId, fullName: data.fullName, role: "CUSTOMER" as const };
  });

export const logout = createServerFn({ method: "POST" }).handler(async ({ context }) => {
  destroySession(contextOf(context));
  return { success: true };
});

export const currentUser = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const authContext = authenticatedContext(context);
    const db = getDb(authContext.env);
    const user = await db.query.users.findFirst({
      where: eq(users.id, (context as RequestContext & { userId: string }).userId),
    });
    return user ? { id: user.id, fullName: user.fullName, role: user.role } : null;
  });

export const updateOrderStatus = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(orderStatusUpdateSchema)
  .handler(async ({ data, context }) => {
    const authContext = authenticatedContext(context);
    const user = await requireRole(authContext, ["ADMIN", "DRIVER"]);
    if (
      user.role === "DRIVER" &&
      !(await driverOwnsOrder(authContext.env, user.id, data.orderId))
    ) {
      throw new Response("You may only update assigned deliveries", { status: 403 });
    }
    return applyOrderStatus(authContext.env, data.orderId, data.status, user.id, data.note);
  });

export const getMyCustomerOrders = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const authContext = authenticatedContext(context);
    const user = await requireRole(authContext, ["CUSTOMER"]);
    const db = getDb(authContext.env);
    const profile = await db.query.customerProfiles.findFirst({
      where: eq(customerProfiles.userId, user.id),
    });
    if (!profile) return [];
    return db.query.orders.findMany({
      where: eq(orders.customerId, profile.customerId),
      orderBy: (table, { desc }) => [desc(table.createdAt)],
    });
  });

export const getMyDriverAssignments = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const authContext = authenticatedContext(context);
    const user = await requireRole(authContext, ["DRIVER"]);
    const db = getDb(authContext.env);
    return db.query.staffAssignments.findMany({
      where: eq(staffAssignments.staffId, user.id),
      orderBy: (table, { desc }) => [desc(table.assignmentDate)],
    });
  });

export const assignDriver = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(driverAssignmentSchema)
  .handler(async ({ data, context }) => {
    const authContext = authenticatedContext(context);
    const admin = await requireRole(authContext, ["ADMIN"]);
    const db = getDb(authContext.env);
    const driver = await db.query.users.findFirst({ where: eq(users.id, data.driverId) });
    const order = await db.query.orders.findFirst({ where: eq(orders.id, data.orderId) });
    if (!driver || driver.role !== "DRIVER")
      throw new Response("Driver not found", { status: 404 });
    if (!order) throw new Response("Order not found", { status: 404 });
    await db.insert(staffAssignments).values({
      id: crypto.randomUUID(),
      orderId: data.orderId,
      staffId: data.driverId,
      assignmentDate: new Date(),
      assignmentStatus: "assigned",
    });
    return applyOrderStatus(
      authContext.env,
      data.orderId,
      "DRIVER_ASSIGNED",
      admin.id,
      "Driver assigned",
    );
  });

export const setDriverAvailability = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(driverAvailabilitySchema)
  .handler(async ({ data, context }) => {
    const authContext = authenticatedContext(context);
    const driver = await requireRole(authContext, ["DRIVER"]);
    await getDb(authContext.env)
      .update(driverProfiles)
      .set({ availability: data.availability })
      .where(eq(driverProfiles.userId, driver.id));
    return { availability: data.availability };
  });

export const recordDriverLocation = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(driverLocationSchema)
  .handler(async ({ data, context }) => {
    const authContext = authenticatedContext(context);
    const driver = await requireRole(authContext, ["DRIVER"]);
    if (data.orderId && !(await driverOwnsOrder(authContext.env, driver.id, data.orderId)))
      throw new Response("You may only update assigned deliveries", { status: 403 });
    const now = new Date();
    const db = getDb(authContext.env);
    await db.insert(driverLocations).values({
      id: crypto.randomUUID(),
      driverId: driver.id,
      orderId: data.orderId ?? null,
      latitude: data.latitude,
      longitude: data.longitude,
      recordedAt: now,
    });
    await db
      .update(driverProfiles)
      .set({ latitude: data.latitude, longitude: data.longitude, locationUpdatedAt: now })
      .where(eq(driverProfiles.userId, driver.id));
    return { recordedAt: now.getTime() };
  });

export const recordDeliveryProof = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(deliveryProofSchema)
  .handler(async ({ data, context }) => {
    const authContext = authenticatedContext(context);
    const driver = await requireRole(authContext, ["DRIVER"]);
    if (!(await driverOwnsOrder(authContext.env, driver.id, data.orderId)))
      throw new Response("You may only update assigned deliveries", { status: 403 });
    await getDb(authContext.env)
      .insert(deliveryProofs)
      .values({
        id: crypto.randomUUID(),
        orderId: data.orderId,
        driverId: driver.id,
        photoReference: data.photoReference ?? null,
        recipientName: data.recipientName ?? null,
        signatureReference: data.signatureReference ?? null,
        notes: data.notes ?? null,
        capturedAt: new Date(),
      });
    return applyOrderStatus(
      authContext.env,
      data.orderId,
      "DELIVERED",
      driver.id,
      "Proof of delivery recorded",
    );
  });

export const adminOrderSummary = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const authContext = authenticatedContext(context);
    await requireRole(authContext, ["ADMIN"]);
    const db = getDb(authContext.env);
    return db.query.orders.findMany({
      limit: 100,
      orderBy: (table, { desc }) => [desc(table.createdAt)],
    });
  });

export const futureBackendCapabilities = z.object({
  authentication: z.literal("server-functions"),
  tracking: z.literal("server-functions"),
  reports: z.literal("planned"),
  payments: z.literal("planned"),
  enquiries: z.literal("planned"),
  settings: z.literal("planned"),
});
