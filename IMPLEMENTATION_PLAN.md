# Flirra Implementation Plan

This document is intentionally limited to the approved roadmap and does not start later goals.

1. Goal 1 — audit and architecture repair.
2. Goal 2 — backend foundation and MySQL migrations.
3. Goal 3 — authentication and account management.
4. Goal 4 — API-backed admin panel.
5. Goal 5 — database-backed profiles and discovery.
6. Goal 6 — messaging.
7. Goal 7 — camera and microphone permissions.
8. Goal 8 — LiveKit calls.
9. Goal 9 — wallet and coins.
10. Goal 10 — Stripe.
11. Goal 11 — user earnings and coin conversion.
12. Goal 12 — withdrawal execution.
13. Goal 13 — live streaming.
14. Goal 14 — notifications and SMTP.
15. Goal 15 — final UI/animation pass.
16. Goal 16 — security and deployment.

Goal 2 remains implemented with live database verification pending. Goal 3 configurable authentication, OAuth adapters, SMTP paths, guest conversion, account settings, creator onboarding and media/preferences foundations are implemented; Goal 3 remains LIVE VERIFICATION PENDING. Goal 4 is IN PROGRESS: protected admin APIs and the production API-first frontend path are implemented, while complete module CRUD, permission matrix mutations, browser acceptance and live MySQL verification remain. Goal 5 and later goals remain deferred.

Goal 4E revises the active business model to unified registered users and User Earnings. Legacy creator data is preserved but creator onboarding, approval and navigation are deferred. Coin conversion settings are persisted with historical rate snapshots.

Goal 4G adds reports, moderation, protected evidence access, user restrictions and blocking without reintroducing separate creator accounts.

## Goals 5–6 implementation status

Goal 5 core profile/discovery APIs and Goal 6 core MySQL messaging APIs are implemented with unified registered-user accounts and HTTP polling. Remaining work before marking these goals implemented includes live media upload/gallery/story viewer verification, attachment retrieval UI, typing indicators, and full browser acceptance.
