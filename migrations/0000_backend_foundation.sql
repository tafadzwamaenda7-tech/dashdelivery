CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY NOT NULL, full_name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT, password_hash TEXT NOT NULL, role TEXT NOT NULL CHECK (role IN ('administrator', 'staff')), account_status TEXT NOT NULL CHECK (account_status IN ('active', 'inactive')), created_at INTEGER NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS users_email_unique ON users(email);
CREATE TABLE IF NOT EXISTS customers (id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT, created_at INTEGER NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS customers_phone_unique ON customers(phone);
CREATE TABLE IF NOT EXISTS services (id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL, description TEXT NOT NULL, starting_price REAL, active INTEGER NOT NULL DEFAULT 1, image_reference TEXT, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY NOT NULL, tracking_reference TEXT NOT NULL, customer_id TEXT NOT NULL REFERENCES customers(id), service_id TEXT NOT NULL REFERENCES services(id), pickup_location TEXT NOT NULL, delivery_location TEXT NOT NULL, task_description TEXT NOT NULL, preferred_delivery_date TEXT NOT NULL, preferred_time TEXT NOT NULL, status TEXT NOT NULL CHECK (status IN ('pending', 'confirmed', 'assigned', 'in_transit', 'delivered', 'cancelled')), confirmed_eta TEXT, quoted_amount REAL, created_at INTEGER NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS orders_tracking_reference_unique ON orders(tracking_reference);
CREATE INDEX IF NOT EXISTS orders_status_index ON orders(status);
CREATE TABLE IF NOT EXISTS order_status_history (id TEXT PRIMARY KEY NOT NULL, order_id TEXT NOT NULL REFERENCES orders(id), previous_status TEXT, new_status TEXT NOT NULL, updated_by TEXT REFERENCES users(id), update_note TEXT, timestamp INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS staff_assignments (id TEXT PRIMARY KEY NOT NULL, order_id TEXT NOT NULL REFERENCES orders(id), staff_id TEXT NOT NULL REFERENCES users(id), assignment_date INTEGER NOT NULL, assignment_status TEXT NOT NULL CHECK (assignment_status IN ('assigned', 'accepted', 'completed', 'cancelled')));
CREATE TABLE IF NOT EXISTS payments (id TEXT PRIMARY KEY NOT NULL, order_id TEXT NOT NULL REFERENCES orders(id), amount REAL NOT NULL, payment_method TEXT NOT NULL, transaction_reference TEXT, payment_status TEXT NOT NULL CHECK (payment_status IN ('pending', 'verified', 'failed', 'refunded')), recorded_by TEXT REFERENCES users(id), created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS enquiries (id TEXT PRIMARY KEY NOT NULL, customer_name TEXT NOT NULL, email TEXT, phone TEXT, message TEXT NOT NULL, status TEXT NOT NULL CHECK (status IN ('new', 'in_progress', 'resolved')), created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS audit_logs (id TEXT PRIMARY KEY NOT NULL, actor_id TEXT REFERENCES users(id), action TEXT NOT NULL, entity_type TEXT NOT NULL, entity_id TEXT, metadata TEXT, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS business_settings (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL, updated_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS order_sequences (year INTEGER PRIMARY KEY NOT NULL, next_number INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS rate_limit_buckets (key TEXT PRIMARY KEY NOT NULL, attempts INTEGER NOT NULL, window_started_at INTEGER NOT NULL);
INSERT OR IGNORE INTO services (id, name, description, starting_price, active, image_reference, created_at) VALUES
('10000000-0000-4000-8000-000000000001', 'Grocery Delivery', 'Fresh groceries and household essentials delivered to your door.', 3, 1, NULL, unixepoch() * 1000),
('10000000-0000-4000-8000-000000000002', 'Airport Pick-up / Drop-off', 'Reliable airport pickup and drop-off support for residents and visitors.', 15, 1, NULL, unixepoch() * 1000),
('10000000-0000-4000-8000-000000000003', 'Bill & Payment Runs', 'Practical bill payment and everyday errand support.', 4, 1, NULL, unixepoch() * 1000),
('10000000-0000-4000-8000-000000000004', 'Document Delivery', 'Secure delivery of documents and business packages.', 4, 1, NULL, unixepoch() * 1000),
('10000000-0000-4000-8000-000000000005', 'Pharmacy & Medical Runs', 'Pharmacy shopping and medical essentials handled with care.', 5, 1, NULL, unixepoch() * 1000),
('10000000-0000-4000-8000-000000000006', 'Custom Requests', 'A flexible request service that requires a quotation.', NULL, 1, NULL, unixepoch() * 1000);
