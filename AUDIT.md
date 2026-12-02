# Flirra Goal 1 Audit

## Runtime identity

- Working directory: `/Users/mymacbook/Downloads/Data_One/Developing/Web Apps/Dating_Final`.
- The repository contains a static browser shell (`index.html`, `app.js`, `demo.js`, `admin.js`) plus a newly added Node/Express server in `src/`.
- The legacy server is `server.py`; it only serves files and falls back to `index.html`.
- The configured Node entry point is `src/server.ts`; compiled output is `dist/src/server.js`.
- `npm run dev` starts the Node server on port 3001. The browser still shows demo content when served by the legacy/static path because the old frontend renderers execute immediately before API state is known.
- A direct shell `curl` from the command sandbox could not reach the PTY-isolated server, so browser-level runtime verification remains pending for Goal 1.

## Confirmed demo/static architecture

| Area | Evidence | Status |
|---|---|---|
| Discover profiles | `app.js` `profiles` array and `discover()` | Hardcoded fixtures |
| LIVE | `app.js` `live()` cards and viewer counts | Hardcoded fixtures; no LiveKit session |
| Messages | `app.js` `messages()` and demo conversation records | Static empty/demo UI |
| Wallet | `app.js` `wallet()` | No persisted balance |
| History | `app.js` `historyPage()` | Hardcoded calls and coin charges |
| Profile drawer | `app.js` `openProfile()` | Fixture data and toast actions |
| Admin users | `admin.js` `adminPeople`/generic renderers | Demo records |
| Admin transactions | `admin.js` `transactionRecords` | Demo records |
| Admin metrics | `admin.js` metric helpers | Hardcoded values |
| Admin forms | `admin.js` drawer submit handlers | Toast-only/demo behavior |
| Authentication | `auth.js` and demo overrides | Not fully connected to server sessions |
| Camera/microphone | `call.js` | No verified `getUserMedia` production flow |
| Database | `database/schema.sql`, `src/database/pool.ts` | Schema and pool exist; external credentials absent |

## Root causes

1. The browser renders static fixture data synchronously from `app.js` and `admin.js` before the API health/data state is available.
2. `demo.js` contains broad global overrides and toast actions that make unavailable production features look interactive.
3. The legacy Python server and the Node server are both valid entry points; using `python3 server.py` bypasses the Node API entirely.
4. The new backend has only a partial API surface; settings, payments, calls, messages, notifications and financial workflows are not complete.
5. The MySQL schema has core identity/wallet tables but needs additional production tables and transactional workflows before financial features can be enabled.
6. No external MySQL credentials are present in `.env.example`; production persistence cannot be verified locally.

## Safe Goal 1 repairs already present

- Node entry point and npm scripts exist.
- Production mode returns explicit database setup errors instead of silently seeding records.
- Registration uses a transactional MySQL write and bcrypt password hash.
- API health and basic data endpoints exist.
- Coin package schema was added without destructive migration.
- Frontend now has a database-unavailable guard in non-demo mode.

## Routes audited

Customer: `/`, `/discover`, `/live`, `/messages`, `/wallet`, `/profile`, `/history`, `/call-history`, `/call/:id`, `/login`, `/register`.

Admin: `/admin`, `/admin/dashboard`, `/admin/users`, `/admin/creators`, `/admin/calls`, `/admin/live`, `/admin/messages`, `/admin/coin-packages`, `/admin/transactions`, `/admin/withdrawals`, `/admin/gifts`, `/admin/reports`, `/admin/notifications`, `/admin/settings`, `/admin/admin-users`, `/admin/roles`, `/admin/activity-logs`.

## Goal 1 conclusion

The browser continues to show demo functionality because `app.js`/`admin.js` still contain synchronous fixture renderers and the browser may still be served by `server.py` instead of the Node server. Goal 2 must migrate those renderers to API-first loading and complete the server contracts.

## Goal 3 runtime verification

- Confirmed listener before repair: PID 8367, Python `server.py`, working directory this repository, bound to `127.0.0.1:3001`.
- Replaced the confirmed obsolete listener with the compiled Node server (`dist/src/server.js`).
- Current runtime identity is available at `/api/runtime`; it reports build identifier, startup time, mode and database readiness without exposing filesystem paths or secrets.
- Current browser reload loads the Node app and displays the production-mode `Setup required` state when MySQL is not configured.
- No service-worker registration or service-worker asset exists in the repository.
- Automatic demo footer/banner injection is now gated behind `DEMO_MODE=true`; normal mode no longer renders localStorage demo authentication or fictional wallet/account UI.
