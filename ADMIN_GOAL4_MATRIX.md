# Goal 4 admin requirement matrix

This matrix records the current implementation boundary. Production mode is API-first and does not render the legacy fixture renderer when the database/session is unavailable.

| Route | Frontend surface | Required API | Primary tables | Current action state | Demo dependency | Verification |
|---|---|---|---|---|---|---|
| `/admin/dashboard` | `adminDashboard()` | `/api/admin/dashboard` | users, payments, call_sessions, withdrawals | Read-only metrics/chart surface; API contract exists | Legacy fixtures remain isolated to explicit demo mode | Live DB pending |
| `/admin/users` | admin table | `/api/admin/users` | users, profiles, wallets | List/search contract exists; CRUD drawer still incomplete | Legacy generic rows isolated in production | Live DB pending |
| `/admin/creators` | creator dedicated surface | `/api/admin/creators` | users, profiles, creator_applications, creator_earnings | List/review surface; approval workflow requires completion | Legacy fixtures isolated | Live DB pending |
| `/admin/calls` | calls table | `/api/admin/calls` | call_sessions, call_events | Read-only list contract exists | Legacy fixtures isolated | Live DB pending |
| `/admin/live` | stream cards | `/api/admin/live` | live_streams | Read-only moderation surface | Legacy fixtures isolated | Live DB pending |
| `/admin/messages` | moderation table | `/api/admin/messages` | reports, conversations, messages | Report list contract required; drawer actions incomplete | Legacy fixtures isolated | Live DB pending |
| `/admin/coin-packages` | catalogue cards | `/api/admin/coin-packages` | coin_packages | Read-only API/list contract exists; create/edit/archive incomplete | Legacy fixtures isolated | Live DB pending |
| `/admin/transactions` | transaction table | `/api/admin/transactions` | payments, transactions, wallet_ledger | Read-only financial records; no generic create allowed | Legacy fixtures isolated | Live DB pending |
| `/admin/withdrawals` | payout table | `/api/admin/withdrawals` | withdrawals, creator_earnings, wallet_ledger | Approval workflow requires transactional service | Legacy fixtures isolated | Live DB pending |
| `/admin/gifts` | gift catalogue | `/api/admin/gifts` | gifts, gift_transactions | List contract exists; catalogue CRUD incomplete | Legacy fixtures isolated | Live DB pending |
| `/admin/reports` | moderation table | `/api/admin/reports` | reports, audit logs | List contract exists; restricted evidence workflow incomplete | Legacy fixtures isolated | Live DB pending |
| `/admin/notifications` | campaign surface | `/api/admin/notifications` | notification_campaigns, notification_deliveries | List contract exists; provider-backed delivery incomplete | Legacy fixtures isolated | Live DB pending |
| `/admin/settings` | settings form | `/api/admin/settings` | platform_settings | Read-only settings API exists; persistence UI incomplete | Legacy fixtures isolated | Live DB pending |
| `/admin/admin-users` | admin table | `/api/admin/admin-users` | users, roles, user_roles | Dedicated endpoint/action set incomplete | Legacy fixtures isolated | Live DB pending |
| `/admin/roles` | permission matrix | `/api/admin/roles` | roles, permissions, role_permissions | Role list exists; mutation enforcement incomplete | Legacy fixtures isolated | Live DB pending |
| `/admin/activity-logs` | audit table | `/api/admin/activity-logs` | admin_audit_logs | Read-only list contract exists; export/details incomplete | Legacy fixtures isolated | Live DB pending |

## Global findings

The revised Goal 4E business model uses unified registered users for earnings. Legacy creator records remain for compatibility, but creator onboarding and active creator navigation are deferred.

Goal 4F adds dedicated financial summary/detail endpoints and guarded withdrawal review transitions. No payout execution or historical financial mutation is exposed.

Goal 4G adds dedicated moderation records, protected evidence access, immutable moderation history and audited user restrictions. Report exports exclude evidence and private content.

Final implementation status: administrator management and role/permission backend workflows are implemented with server-side permission checks. Live database and browser verification remain pending.

- `admin.js` still contains a legacy fixture renderer and simulated toast actions. It is now reachable only when explicit demo mode is enabled; normal mode shows a setup/auth state instead of fabricated records.
- The shared shell now normalizes the sidebar into header, scrollable navigation, and stationary footer sections.
- Full live verification is blocked until MySQL credentials and an authorized administrator session are available.
- Goal 4 is not complete: module-specific CRUD, server authorization, and database-backed browser verification remain work items.

## Goal 4 continuation status

- 4.3 API infrastructure: IMPLEMENTED — new `/api/admin/*` router applies server-side administrator checks, Zod validation, pagination, parameterized SQL, CSRF middleware inherited from the app, and audit writes for mutating actions.
- 4.4 Dashboard: IMPLEMENTED — `/api/admin/dashboard` aggregates users, creators, calls, revenue, earnings, withdrawals, coins and reports from MySQL; live verification pending.
- 4.5 Users/creators: IN PROGRESS — dedicated list/detail/status/review endpoints added; complete drawer integration and document-review workflow remain.
- 4.6 Packages/gifts: IN PROGRESS — validated create/update/list endpoints added; archive/upload UI and live persistence remain.
- 4.7 Transactions/withdrawals: IN PROGRESS — dedicated financial list and withdrawal review endpoints added; payment evidence and full ledger workflow remain in later goals.
- 4.8–4.11: IN PROGRESS — protected list/status endpoints exist for reports, admin users, activity logs and settings; calls/messages/live/notification CRUD and permission-matrix mutations remain.
- 4.12–4.14: NOT VERIFIED — browser automation and live MySQL verification are still unavailable.

## Goal 4 frontend continuation status

- 4A: IMPLEMENTED — `adminApi` now centralizes credentialed GET/POST/PATCH requests, CSRF headers, timeout, abort handling and structured unauthorized/permission/database errors.
- 4B: IMPLEMENTED — production dashboard cards load from `/api/admin/dashboard`; no random or hardcoded production metrics are rendered.
- 4C–4L: IN PROGRESS — production tables now load module-specific API responses with loading, empty, error and pagination states; dedicated form drawers, export endpoints, advanced filters and complete action wiring remain.
- 4M–4O: IN PROGRESS — server authorization and audit writes exist for implemented mutations; full permission matrix, focus trapping, confirmations and all drawer actions remain.
- 4P: IMPLEMENTED — shared admin production table/card/loading styles use the existing charcoal/pink tokens.
- 4Q–4S: NOT VERIFIED — browser acceptance and live MySQL integration are still unavailable.

## Goal 4 final functional continuation

- 4.25–4.26: IN PROGRESS — production drawers now use a shared API-backed form shell with fixed header/body/footer, duplicate-submit protection, error display and close/cancel behavior. Module-specific review forms continue to expand.
- 4.27: IN PROGRESS — production tables use server pagination and API responses; advanced query filters and debounced search remain.
- 4.28: IMPLEMENTED — authorized CSV export endpoint added with audit logging and formula-injection protection for users, creators, transactions, withdrawals, reports and activity logs.
- 4.29: IN PROGRESS — role/permission read and super-admin-only mutation endpoints added; complete administrator management and permission enforcement across every module remain.
- 4.30: IN PROGRESS — report status/review APIs exist; protected evidence storage/retrieval and moderation history remain.
- 4.31: IMPLEMENTED — notification campaign list/create/update endpoints added; delivery workers remain deferred to Goal 14.
- 4.32: IN PROGRESS — settings persistence endpoint exists; complete section-specific UI and integration connection tests remain.
- 4.33–4.37: NOT VERIFIED — live MySQL and browser acceptance remain unavailable.
- 4.38 Coin packages: IMPLEMENTED — LIVE VERIFICATION PENDING — package description/archive metadata, server-side filters, record detail retrieval, create/edit/view drawers and activate/deactivate/archive endpoints are connected with audit writes.
- 4.39 Gift management: IMPLEMENTED — LIVE VERIFICATION PENDING — gift schema migration, filtered/detail/create/update/status APIs, protected image upload and production create/edit/view drawers are connected; live persistence/browser verification remains.
