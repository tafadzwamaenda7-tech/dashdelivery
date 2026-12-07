PRAGMA foreign_keys = OFF;

-- The original migration used a restrictive role check. Rebuild the table while
-- preserving every existing user id and account, mapping legacy staff to DRIVER.
CREATE TABLE users_v2 (
  id TEXT PRIMARY KEY NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('CUSTOMER', 'DRIVER', 'ADMIN')),
  account_status TEXT NOT NULL CHECK (account_status IN ('active', 'inactive')),
  created_at INTEGER NOT NULL
);
INSERT INTO users_v2 (id, full_name, email, phone, password_hash, role, account_status, created_at)
SELECT id, full_name, email, phone, password_hash,
  CASE role WHEN 'administrator' THEN 'ADMIN' WHEN 'staff' THEN 'DRIVER' ELSE role END,
  account_status, created_at
FROM users;
DROP TABLE users;
ALTER TABLE users_v2 RENAME TO users;
CREATE UNIQUE INDEX IF NOT EXISTS users_email_unique ON users(email);

-- Expand the lifecycle without changing existing order identifiers or customer data.
CREATE TABLE orders_v2 (
  id TEXT PRIMARY KEY NOT NULL,
  tracking_reference TEXT NOT NULL,
  customer_id TEXT NOT NULL REFERENCES customers(id),
  service_id TEXT NOT NULL REFERENCES services(id),
  pickup_location TEXT NOT NULL,
  delivery_location TEXT NOT NULL,
  task_description TEXT NOT NULL,
  preferred_delivery_date TEXT NOT NULL,
  preferred_time TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('PENDING','CONFIRMED','PREPARING','DRIVER_ASSIGNED','ARRIVED_AT_PICKUP','PICKED_UP','ON_THE_WAY','ARRIVED_AT_DESTINATION','DELIVERED','CANCELLED','FAILED')),
  confirmed_eta TEXT,
  quoted_amount REAL,
  created_at INTEGER NOT NULL
);
INSERT INTO orders_v2
SELECT id, tracking_reference, customer_id, service_id, pickup_location, delivery_location,
  task_description, preferred_delivery_date, preferred_time,
  CASE status
    WHEN 'pending' THEN 'PENDING'
    WHEN 'confirmed' THEN 'CONFIRMED'
    WHEN 'assigned' THEN 'DRIVER_ASSIGNED'
    WHEN 'in_transit' THEN 'ON_THE_WAY'
    WHEN 'delivered' THEN 'DELIVERED'
    WHEN 'cancelled' THEN 'CANCELLED'
    ELSE 'PENDING'
  END,
  confirmed_eta, quoted_amount, created_at
FROM orders;
DROP TABLE orders;
ALTER TABLE orders_v2 RENAME TO orders;
CREATE UNIQUE INDEX IF NOT EXISTS orders_tracking_reference_unique ON orders(tracking_reference);
CREATE INDEX IF NOT EXISTS orders_status_index ON orders(status);
CREATE INDEX IF NOT EXISTS orders_customer_created_index ON orders(customer_id, created_at);

CREATE TABLE IF NOT EXISTS customer_profiles (
  user_id TEXT PRIMARY KEY NOT NULL REFERENCES users(id),
  customer_id TEXT NOT NULL UNIQUE REFERENCES customers(id),
  notification_preference TEXT NOT NULL DEFAULT 'both' CHECK (notification_preference IN ('email','whatsapp','both'))
);
CREATE TABLE IF NOT EXISTS driver_profiles (
  user_id TEXT PRIMARY KEY NOT NULL REFERENCES users(id),
  license_number TEXT NOT NULL UNIQUE,
  vehicle_description TEXT,
  availability TEXT NOT NULL DEFAULT 'offline' CHECK (availability IN ('offline','available','busy')),
  latitude REAL,
  longitude REAL,
  location_updated_at INTEGER
);
CREATE TABLE IF NOT EXISTS admin_permissions (
  user_id TEXT NOT NULL REFERENCES users(id),
  permission TEXT NOT NULL,
  UNIQUE(user_id, permission)
);
CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id),
  token_hash TEXT NOT NULL UNIQUE,
  expires_at INTEGER NOT NULL,
  used_at INTEGER,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS notifications (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id),
  order_id TEXT REFERENCES orders(id),
  channel TEXT NOT NULL CHECK (channel IN ('in_app','email','whatsapp')),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  read_at INTEGER,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS driver_locations (
  id TEXT PRIMARY KEY NOT NULL,
  driver_id TEXT NOT NULL REFERENCES users(id),
  order_id TEXT REFERENCES orders(id),
  latitude REAL NOT NULL,
  longitude REAL NOT NULL,
  recorded_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS delivery_proofs (
  id TEXT PRIMARY KEY NOT NULL,
  order_id TEXT NOT NULL UNIQUE REFERENCES orders(id),
  driver_id TEXT NOT NULL REFERENCES users(id),
  photo_reference TEXT,
  recipient_name TEXT,
  signature_reference TEXT,
  notes TEXT,
  captured_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS support_tickets (
  id TEXT PRIMARY KEY NOT NULL,
  customer_id TEXT REFERENCES customers(id),
  order_id TEXT REFERENCES orders(id),
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','in_progress','resolved','closed')),
  assigned_to TEXT REFERENCES users(id),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS customer_profiles_customer_index ON customer_profiles(customer_id);
CREATE INDEX IF NOT EXISTS notifications_user_created_index ON notifications(user_id, created_at);
CREATE INDEX IF NOT EXISTS driver_locations_driver_time_index ON driver_locations(driver_id, recorded_at);
CREATE INDEX IF NOT EXISTS support_tickets_status_index ON support_tickets(status);

PRAGMA foreign_keys = ON;
