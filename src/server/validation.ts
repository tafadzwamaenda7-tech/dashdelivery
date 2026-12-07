import { z } from "zod";

import { normalizeTrackingReference } from "@/lib/tracking";

export const orderStatusSchema = z.enum([
  "PENDING",
  "CONFIRMED",
  "PREPARING",
  "DRIVER_ASSIGNED",
  "ARRIVED_AT_PICKUP",
  "PICKED_UP",
  "ON_THE_WAY",
  "ARRIVED_AT_DESTINATION",
  "DELIVERED",
  "CANCELLED",
  "FAILED",
]);
export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(12).max(200),
});
export const registrationSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(254),
  phone: z.string().trim().min(7).max(30),
  password: z.string().min(12).max(200),
});
export const orderStatusUpdateSchema = z.object({
  orderId: z.string().uuid(),
  status: orderStatusSchema,
  note: z.string().trim().max(500).optional(),
});
export const driverAssignmentSchema = z.object({
  orderId: z.string().uuid(),
  driverId: z.string().uuid(),
});
export const driverAvailabilitySchema = z.object({
  availability: z.enum(["offline", "available", "busy"]),
});
export const driverLocationSchema = z.object({
  orderId: z.string().uuid().optional(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});
export const deliveryProofSchema = z.object({
  orderId: z.string().uuid(),
  photoReference: z.string().trim().max(500).optional(),
  recipientName: z.string().trim().max(120).optional(),
  signatureReference: z.string().trim().max(500).optional(),
  notes: z.string().trim().max(1000).optional(),
});
export const trackingSchema = z.object({
  reference: z
    .string()
    .transform(normalizeTrackingReference)
    .pipe(z.string().regex(/^DASH-\d{4}-\d{6}$/)),
});
export const createOrderSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(30),
  email: z.string().email().max(254).optional().or(z.literal("")),
  serviceId: z.string().uuid(),
  pickupLocation: z.string().trim().min(2).max(300),
  deliveryLocation: z.string().trim().min(2).max(300),
  taskDescription: z.string().trim().min(2).max(2000),
  preferredDeliveryDate: z.string().date(),
  preferredTime: z.string().trim().min(2).max(80),
});
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
