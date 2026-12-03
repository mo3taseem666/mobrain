# MoBrain Backend & APIs Module (Planned)

**Status:** `planned` (activate in `mobrain.config.json` and `module.json` once built).

## Planned Scope
- REST / RPC / GraphQL contract design & OpenAPI specs
- PostgreSQL / Drizzle schema patterns, migrations, indexing, and transactions
- Auth, RBAC, session hygiene, rate limiting, and webhooks idempotency
- Background queues, cron jobs, and structured error handling

## Activation
1. Add `rules/AGENTS.md` and `skills/*/SKILL.md` inside this directory.
2. Set `"status": "active"` in `module.json` and `mobrain.config.json`.
3. Run `npm run validate && npm run sync:all`.
