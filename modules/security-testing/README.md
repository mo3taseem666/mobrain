# MoBrain Security & Testing Module (Planned)

**Status:** `planned` (activate in `mobrain.config.json` and `module.json` once built).

## Planned Scope
- Auth/CSRF/XSS/SSRF/SQLi threat modeling & security review checklist
- TDD red-green-refactor discipline (Vitest / Node test runner)
- Playwright E2E test suites & performance profiling

## Activation
1. Add `rules/AGENTS.md` and `skills/*/SKILL.md` inside this directory.
2. Set `"status": "active"` in `module.json` and `mobrain.config.json`.
3. Run `npm run validate && npm run sync:all`.
