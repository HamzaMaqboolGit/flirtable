# Flirra Architecture

## Approved stack

- Node.js, Express and TypeScript
- MySQL through `mysql2/promise`
- Zod validation
- HTTP-only cookie sessions
- Stripe, LiveKit and Nodemailer adapters
- Static frontend preserved during migration

## Runtime

`src/server.ts` creates the Express application, applies security middleware, exposes `/api/*`, serves the existing frontend assets and falls back to `index.html` for application routes. `server.py` is retained as a legacy static fallback and must not be used for production.

## Data boundary

Production mode is database-first. If MySQL is unavailable, API endpoints return a structured 503 response. Demo mode is controlled by `DEMO_MODE=true` and is isolated to browser fixtures.

## Migration direction

1. API-first loaders for customer routes.
2. API-backed admin tables and forms.
3. Session and RBAC enforcement.
4. Ledger transactions for coins, earnings, gifts and withdrawals.
5. Stripe/LiveKit/SMTP integration verification.

## Unified account model

Registered users are the active earning account type. Guests remain ineligible for cash withdrawal until conversion and verification. Legacy creator tables and historical records are preserved for compatibility, but creator onboarding, approval and creator-only navigation are deferred.

## Goals 5–6 additions

Profile discovery uses parameterized MySQL queries and excludes blocked, suspended, underage and non-adult-verified accounts. Presence uses an HTTP heartbeat with database expiry semantics and does not require Redis or inbound WebSockets. Messaging uses MySQL conversations/members/messages with participant authorization, incremental retrieval, read receipts, duplicate protection and browser polling. Profile and message media remain protected by the existing authenticated media infrastructure.

Wallet and payment flows use MySQL row locks, immutable ledger references, idempotency keys and server-authoritative fixed-precision calculations. Stripe Checkout creates pending payment records; wallet credits must only occur after verified webhook settlement. Withdrawals reserve cash transactionally and remain unpaid until a future verified payout provider workflow.
