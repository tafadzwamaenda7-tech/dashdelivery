import { eq } from "drizzle-orm";

import type { RuntimeEnv } from "../env";
import { getDb } from "../db/client";
import { customers, orderSequences, orderStatusHistory, orders, services } from "../db/schema";
import type { CreateOrderInput } from "../validation";

function uuid(): string {
  return crypto.randomUUID();
}

export async function nextTrackingReference(env: RuntimeEnv): Promise<string> {
  const db = getDb(env);
  const year = new Date().getUTCFullYear();
  const result = await db.run(
    `INSERT INTO order_sequences (year, next_number) VALUES (${year}, 2)
     ON CONFLICT(year) DO UPDATE SET next_number = order_sequences.next_number + 1
     RETURNING next_number - 1 AS number`,
  );
  const number = Number((result.results[0] as { number?: number } | undefined)?.number);
  if (!Number.isInteger(number) || number < 1 || number > 999999)
    throw new Error("Order reference sequence exhausted");
  return `DASH-${year}-${String(number).padStart(6, "0")}`;
}

export async function createOrder(env: RuntimeEnv, input: CreateOrderInput) {
  const db = getDb(env);
  const service = await db.query.services.findFirst({ where: eq(services.id, input.serviceId) });
  if (!service || !service.active) throw new Error("Selected service is unavailable");

  const now = new Date();
  const customerId = uuid();
  const orderId = uuid();
  const trackingReference = await nextTrackingReference(env);
  await db
    .insert(customers)
    .values({
      id: customerId,
      name: input.customerName,
      phone: input.phone,
      email: input.email || null,
      createdAt: now,
    })
    .onConflictDoUpdate({
      target: customers.phone,
      set: { name: input.customerName, email: input.email || null },
    });
  const customer = await db.query.customers.findFirst({ where: eq(customers.phone, input.phone) });
  if (!customer) throw new Error("Customer could not be saved");
  await db.insert(orders).values({
    id: orderId,
    trackingReference,
    customerId: customer.id,
    serviceId: service.id,
    pickupLocation: input.pickupLocation,
    deliveryLocation: input.deliveryLocation,
    taskDescription: input.taskDescription,
    preferredDeliveryDate: input.preferredDeliveryDate,
    preferredTime: input.preferredTime,
    status: "PENDING",
    quotedAmount: service.startingPrice,
    createdAt: now,
  });
  await db.insert(orderStatusHistory).values({
    id: uuid(),
    orderId,
    previousStatus: null,
    newStatus: "PENDING",
    updatedBy: null,
    updateNote: "Order received",
    timestamp: now,
  });
  return {
    orderId,
    trackingReference,
    status: "PENDING" as const,
    quotedAmount: service.startingPrice,
  };
}

export async function trackOrder(env: RuntimeEnv, reference: string) {
  const db = getDb(env);
  const result = await db
    .select({ order: orders, serviceName: services.name })
    .from(orders)
    .innerJoin(services, eq(orders.serviceId, services.id))
    .where(eq(orders.trackingReference, reference))
    .limit(1);
  const row = result[0];
  if (!row) return null;
  const history = await db
    .select({
      previousStatus: orderStatusHistory.previousStatus,
      newStatus: orderStatusHistory.newStatus,
      note: orderStatusHistory.updateNote,
      timestamp: orderStatusHistory.timestamp,
    })
    .from(orderStatusHistory)
    .where(eq(orderStatusHistory.orderId, row.order.id));
  return {
    reference: row.order.trackingReference,
    serviceName: row.serviceName,
    status: row.order.status,
    createdAt: row.order.createdAt,
    confirmedEta: row.order.confirmedEta,
    pickupLocation: row.order.pickupLocation,
    deliveryLocation: row.order.deliveryLocation,
    history: history.map((entry) => ({
      status: entry.newStatus,
      timestamp: entry.timestamp,
      publicNote: entry.note,
    })),
  };
}
