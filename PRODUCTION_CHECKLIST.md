# Production checklist

- [ ] External MySQL credentials configured and SSL requirements confirmed.
- [ ] Migrations applied to an isolated/staging database, then production backup taken.
- [ ] Initial Super Admin created with `npm run admin:create`.
- [ ] HTTPS and secure session cookies enabled.
- [ ] Stripe test webhook verified before live mode; payment credits only from signed webhooks.
- [ ] LiveKit credentials and room authorization verified.
- [ ] SMTP credentials verified without exposing secrets; outbox retries monitored.
- [ ] Persistent media storage and backup/restore tested.
- [ ] `/api/health` and `/api/runtime` checked after restart.
- [ ] Playwright acceptance run in supported Chromium, Firefox or WebKit.
- [ ] Responsive checks completed at required viewports.
- [ ] No demo records or fake balances exist in production.
- [ ] Payout execution remains disabled until provider eligibility and recipient verification are approved.
