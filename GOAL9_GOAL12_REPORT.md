# Goals 9–12 report

Status: CORE WALLET AND PAYMENT WORKFLOWS IMPLEMENTED — LIVE VERIFICATION PENDING

Implemented:

- Unified wallet balance retrieval with purchased, promotional, earned, pending, available cash and reserved balances.
- Active coin package retrieval.
- Stripe Checkout session creation with package validation, pending payment records and idempotency keys.
- Transactional gift sending with row locking, source separation, self-gift protection and duplicate prevention.
- Server-calculated earned-coin conversion using historical conversion rates and commission settings.
- Transactional withdrawal reservation with configured limits, fees and immutable status-history creation.
- Wallet frontend with real balances, activity, package checkout, conversion and withdrawal actions.
- Migration 013 for wallet, payment, gift and earnings accounting fields.

Verification:

- Build, lint and typecheck pass.
- Unit tests: 54 passing across 15 files.
- MySQL verification blocked by missing DB_HOST, DB_USER and DB_NAME.
- Stripe live/test verification blocked by missing Stripe credentials.
- Browser verification remains blocked by the macOS Chromium sandbox failure.

Remaining gaps:

- Stripe webhook raw-body signature handling and full refund/dispute reconciliation.
- Complete story/media attachment UI, typing indicators and incoming-call UI.
- Full paid-call billing reconciliation and low-balance termination.
- Gift earnings crediting and complete payout provider onboarding.
- Live two-user LiveKit, Stripe and MySQL integration tests.
