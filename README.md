# Flirra

Runnable visual foundation for the Flirra dating, private calling, LIVE, wallet, and profile experience.

## Run locally

```bash
npm install
cp .env.example .env
npm run db:migrate
npm run dev
```

Then open http://localhost:3001. The custom server falls back to `index.html` for application routes such as `/call/maya`, so direct links and refreshes do not return 404.

The Node server serves the existing frontend and exposes the backend under `/api`. Production mode never seeds or fabricates records. Configure an externally hosted MySQL database in `.env`; without it, `/api/health` reports `DATABASE_NOT_CONFIGURED` and data endpoints return a clear 503 response. `DEMO_MODE=true` is required before running the optional seed command.

Production build and start:

```bash
npm run build
npm start
```
