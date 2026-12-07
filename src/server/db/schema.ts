import { sql } from "drizzle-orm";
import { index, integer, real, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

const id = () => text().primaryKey().notNull();
const createdAt = () => integer("created_at", { mode: "timestamp_ms" }).notNull();

export const users = sqliteTable(
  "users",
  {
    id: id(),
    fullName: text("full_name").notNull(),
    email: text().notNull(),
    phone: text(),
    passwordHash: text("password_hash").notNull(),
    role: text({ enum: ["CUSTOMER", "DRIVER", "ADMIN"] }).notNull(),
    accountStatus: text("account_status", { enum: ["active", "inactive"] }).notNull(),
    createdAt: createdAt(),
  },
  (table) => [uniqueIndex("users_email_unique").on(table.email)],
);

export const customers = sqliteTable(
  "customers",
  {
    id: id(),
    name: text().notNull(),
    phone: text().notNull(),
    email: text(),
    createdAt: createdAt(),
  },
  (table) => [uniqueIndex("customers_phone_unique").on(table.phone)],
);

export const services = sqliteTable("services", {
  id: id(),
  name: text().notNull(),
  description: text().notNull(),
  startingPrice: real("starting_price"),
  active: integer({ mode: "boolean" }).notNull().default(true),
  imageReference: text("image_reference"),
  createdAt: createdAt(),
});

export const orders = sqliteTable(
  "orders",
  {
    id: id(),
    trackingReference: text("tracking_reference").notNull(),
    customerId: text("customer_id")
      .notNull()
      .references(() => customers.id),
    serviceId: text("service_id")
      .notNull()
      .references(() => services.id),
    pickupLocation: text("pickup_location").notNull(),
    deliveryLocation: text("delivery_location").notNull(),
    taskDescription: text("task_description").notNull(),
    preferredDeliveryDate: text("preferred_delivery_date").notNull(),
    preferredTime: text("preferred_time").notNull(),
    status: text({
      enum: [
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
      ],
    }).notNull(),
    confirmedEta: text("confirmed_eta"),
    quotedAmount: real("quoted_amount"),
    createdAt: createdAt(),
  },
  (table) => [uniqueIndex("orders_tracking_reference_unique").on(table.trackingReference)],
);

export const orderStatusHistory = sqliteTable("order_status_history", {
  id: id(),
  orderId: text("order_id")
    .notNull()
    .references(() => orders.id),
  previousStatus: text("previous_status"),
  newStatus: text("new_status").notNull(),
  updatedBy: text("updated_by").references(() => users.id),
  updateNote: text("update_note"),
  timestamp: createdAt(),
});

export const staffAssignments = sqliteTable("staff_assignments", {
  id: id(),
  orderId: text("order_id")
    .notNull()
    .references(() => orders.id),
  staffId: text("staff_id")
    .notNull()
    .references(() => users.id),
  assignmentDate: createdAt(),
  assignmentStatus: text("assignment_status", {
    enum: ["assigned", "accepted", "completed", "cancelled"],
  }).notNull(),
});

export const payments = sqliteTable("payments", {
  id: id(),
  orderId: text("order_id")
    .notNull()
    .references(() => orders.id),
  amount: real().notNull(),
  paymentMethod: text("payment_method").notNull(),
  transactionReference: text("transaction_reference"),
  paymentStatus: text("payment_status", {
    enum: ["pending", "verified", "failed", "refunded"],
  }).notNull(),
  recordedBy: text("recorded_by").references(() => users.id),
  createdAt: createdAt(),
});

export const enquiries = sqliteTable("enquiries", {
  id: id(),
  customerName: text("customer_name").notNull(),
  email: text(),
  phone: text(),
  message: text().notNull(),
  status: text({ enum: ["new", "in_progress", "resolved"] }).notNull(),
  createdAt: createdAt(),
});

export const auditLogs = sqliteTable("audit_logs", {
  id: id(),
  actorId: text("actor_id").references(() => users.id),
  action: text().notNull(),
  entityType: text("entity_type").notNull(),
  entityId: text("entity_id"),
  metadata: text({ mode: "json" }).$type<Record<string, unknown> | null>(),
  createdAt: createdAt(),
});

export const businessSettings = sqliteTable("business_settings", {
  key: text().primaryKey(),
  value: text().notNull(),
  updatedAt: createdAt(),
});

export const orderSequences = sqliteTable("order_sequences", {
  year: integer().primaryKey(),
  nextNumber: integer("next_number").notNull().default(1),
});

export const rateLimitBuckets = sqliteTable("rate_limit_buckets", {
  key: text().primaryKey(),
  attempts: integer().notNull(),
  windowStartedAt: integer("window_started_at").notNull(),
});

export const customerProfiles = sqliteTable("customer_profiles", {
  userId: text("user_id")
    .primaryKey()
    .references(() => users.id),
  customerId: text("customer_id")
    .notNull()
    .unique()
    .references(() => customers.id),
  notificationPreference: text("notification_preference", { enum: ["email", "whatsapp", "both"] })
    .notNull()
    .default("both"),
});

export const driverProfiles = sqliteTable(
  "driver_profiles",
  {
    userId: text("user_id")
      .primaryKey()
      .references(() => users.id),
    licenseNumber: text("license_number").notNull(),
    vehicleDescription: text("vehicle_description"),
    availability: text({ enum: ["offline", "available", "busy"] })
      .notNull()
      .default("offline"),
    latitude: real(),
    longitude: real(),
    locationUpdatedAt: integer("location_updated_at", { mode: "timestamp_ms" }),
  },
  (table) => [uniqueIndex("driver_profiles_license_unique").on(table.licenseNumber)],
);

export const adminPermissions = sqliteTable(
  "admin_permissions",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    permission: text().notNull(),
  },
  (table) => [
    uniqueIndex("admin_permissions_user_permission_unique").on(table.userId, table.permission),
  ],
);

export const passwordResetTokens = sqliteTable(
  "password_reset_tokens",
  {
    id: id(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    tokenHash: text("token_hash").notNull(),
    expiresAt: integer("expires_at").notNull(),
    usedAt: integer("used_at"),
    createdAt: createdAt(),
  },
  (table) => [
    uniqueIndex("password_reset_tokens_hash_unique").on(table.tokenHash),
    index("password_reset_tokens_user_index").on(table.userId),
  ],
);

export const notifications = sqliteTable(
  "notifications",
  {
    id: id(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    orderId: text("order_id").references(() => orders.id),
    channel: text({ enum: ["in_app", "email", "whatsapp"] }).notNull(),
    title: text().notNull(),
    message: text().notNull(),
    readAt: integer("read_at"),
    createdAt: createdAt(),
  },
  (table) => [index("notifications_user_created_index").on(table.userId, table.createdAt)],
);

export const driverLocations = sqliteTable(
  "driver_locations",
  {
    id: id(),
    driverId: text("driver_id")
      .notNull()
      .references(() => users.id),
    orderId: text("order_id").references(() => orders.id),
    latitude: real().notNull(),
    longitude: real().notNull(),
    recordedAt: createdAt(),
  },
  (table) => [index("driver_locations_driver_time_index").on(table.driverId, table.recordedAt)],
);

export const deliveryProofs = sqliteTable("delivery_proofs", {
  id: id(),
  orderId: text("order_id")
    .notNull()
    .unique()
    .references(() => orders.id),
  driverId: text("driver_id")
    .notNull()
    .references(() => users.id),
  photoReference: text("photo_reference"),
  recipientName: text("recipient_name"),
  signatureReference: text("signature_reference"),
  notes: text(),
  capturedAt: createdAt(),
});

export const supportTickets = sqliteTable(
  "support_tickets",
  {
    id: id(),
    customerId: text("customer_id").references(() => customers.id),
    orderId: text("order_id").references(() => orders.id),
    subject: text().notNull(),
    message: text().notNull(),
    status: text({ enum: ["open", "in_progress", "resolved", "closed"] })
      .notNull()
      .default("open"),
    assignedTo: text("assigned_to").references(() => users.id),
    createdAt: createdAt(),
    updatedAt: createdAt(),
  },
  (table) => [index("support_tickets_status_index").on(table.status)],
);

export const schemaTables = {
  users,
  customers,
  services,
  orders,
  orderStatusHistory,
  staffAssignments,
  payments,
  enquiries,
  auditLogs,
  businessSettings,
  orderSequences,
  rateLimitBuckets,
  customerProfiles,
  driverProfiles,
  adminPermissions,
  passwordResetTokens,
  notifications,
  driverLocations,
  deliveryProofs,
  supportTickets,
};

export const sqliteNow = sql`(unixepoch() * 1000)`;
