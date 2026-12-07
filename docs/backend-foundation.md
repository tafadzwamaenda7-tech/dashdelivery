# Backend foundation

Dash Delivery uses Cloudflare D1 (SQLite) with Drizzle ORM. The Worker receives the D1 binding as
`DB`; server functions access it through the per-request runtime context. `wrangler.toml.example`
contains the deployment shape without inventing a real database ID.

## Local setup

1. Copy `.dev.vars.example` to `.dev.vars` and replace the example `SESSION_SECRET` with a random
   value of at least 32 characters.
2. Replace the placeholder D1 ID in `wrangler.toml` after creating or locating the real database.
3. Apply local migrations with `npm run db:migrate`, then run `npm run dev`. This builds and starts
   the Worker through Wrangler so the `DB` binding is available. `npm run dev:vite` is UI-only and
   does not provide Cloudflare bindings.
4. Apply the production migration only after reviewing the real binding with
   `npm run db:migrate:remote`.

Drizzle Kit's HTTP workflow requires `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_DATABASE_ID`, and
`CLOUDFLARE_D1_TOKEN`. These are never read by browser code.

## Security decisions

- Authentication uses signed, short-lived, HttpOnly `__Host-` cookies.
- TanStack Start's CSRF middleware protects server-function requests.
- Passwords use Web Crypto PBKDF2-HMAC-SHA-256 with a per-password random salt and 310,000
  iterations. This is the Worker-compatible alternative to native Argon2id packages.
- Private server functions require authentication middleware.
- Order references use a D1 sequence row with an atomic upsert and a unique database index.

The current server-function layer covers public services, order creation, tracking, registration,
login, logout, current-user lookup, customer-owned order lookup, administrator order summary,
driver assignments, server-side role checks, lifecycle transitions, driver availability/location
capture, and proof-of-delivery records. No fake responses or simulated external transactions are
provided.

## Migration verification status

`migrations/0001_platform_roles_and_operations.sql` is version-controlled and additive around the
existing data. It rebuilds only the two original tables whose SQLite checks prevented the new role
and lifecycle values, copying every existing user and order identifier. It has been applied and
verified against the local Wrangler D1 database. The remote database has not been touched:
`wrangler.toml` intentionally contains a placeholder database ID, so no production migration or
production query can be claimed until the real ID is supplied.
