# Flirra deployment

## Runtime

Use the Node.js application only:

```sh
npm ci
npm run build
npm run db:migrate
npm start
```

The application listens on the configured `PORT` (3001 for the current deployment). Do not use the obsolete Python demo server.

## Required environment

Configure external MySQL with `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` and `DB_PASSWORD`. Configure `SESSION_SECRET`, `APP_URL`, and production HTTPS. Stripe customer payments require `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY` and `STRIPE_WEBHOOK_SECRET`. LiveKit requires its URL, API key and API secret. SMTP requires the existing SMTP host, port, username and password variables.

Never commit secrets. Stored secrets must not be returned by configuration APIs.

## Webhooks and scheduled work

Register the Stripe webhook at `/api/payments/webhook` and preserve the raw request body for signature verification. Configure the Hostinger cron/scheduled worker to process pending notification outbox rows once the SMTP worker is enabled.

## Storage and operations

Use persistent Hostinger storage for private media, HTTPS for camera/media access, and regular MySQL/media backups. Test migrations on an isolated database first. Roll back by restoring the previous application build and database backup; do not delete historical financial or moderation records.

Health endpoints: `/api/health` and `/api/runtime`.
