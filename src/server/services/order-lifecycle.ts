import { and, eq } from "drizzle-orm";

import type { RuntimeEnv } from "../env";
import { getDb } from "../db/client";
import { orderStatusHistory, orders, staffAssignments } from "../db/schema";

export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PREPARING"
  | "DRIVER_ASSIGNED"
  | "ARRIVED_AT_PICKUP"
  | "PICKED_UP"
  | "ON_THE_WAY"
  | "ARRIVED_AT_DESTINATION"
  | "DELIVERED"
  | "CANCELLED"
  | "FAILED";

const transitions: Record<OrderStatus, readonly OrderStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PREPARING", "CANCELLED"],
  PREPARING: ["DRIVER_ASSIGNED", "CANCELLED"],
  DRIVER_ASSIGNED: ["ARRIVED_AT_PICKUP", "FAILED", "CANCELLED"],
  ARRIVED_AT_PICKUP: ["PICKED_UP", "FAILED"],
  PICKED_UP: ["ON_THE_WAY", "FAILED"],
  ON_THE_WAY: ["ARRIVED_AT_DESTINATION", "FAILED"],
  ARRIVED_AT_DESTINATION: ["DELIVERED", "FAILED"],
  DELIVERED: [],
  CANCELLED: [],
  FAILED: [],
};

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  return transitions[from].includes(to);
}

export async function updateOrderStatus(
  env: RuntimeEnv,
  orderId: string,
  nextStatus: OrderStatus,
  actorId: string,
  note?: string,
) {
  const db = getDb(env);
  const order = await db.query.orders.findFirst({ where: eq(orders.id, orderId) });
  if (!order) throw new Response("Order not found", { status: 404 });
  const previousStatus = order.status as OrderStatus;
  if (!canTransition(previousStatus, nextStatus))
    throw new Response(`Invalid order transition from ${previousStatus} to ${nextStatus}`, {
      status: 409,
    });
  await db.update(orders).set({ status: nextStatus }).where(eq(orders.id, orderId));
  await db.insert(orderStatusHistory).values({
    id: crypto.randomUUID(),
    orderId,
    previousStatus,
    newStatus: nextStatus,
    updatedBy: actorId,
    updateNote: note?.trim() || null,
    timestamp: new Date(),
  });
  return { orderId, previousStatus, status: nextStatus };
}

export async function driverOwnsOrder(
  env: RuntimeEnv,
  driverId: string,
  orderId: string,
): Promise<boolean> {
  const assignment = await getDb(env).query.staffAssignments.findFirst({
    where: and(eq(staffAssignments.orderId, orderId), eq(staffAssignments.staffId, driverId)),
  });
  return Boolean(assignment && assignment.assignmentStatus !== "cancelled");
}
