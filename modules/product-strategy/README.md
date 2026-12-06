# MoBrain Product Strategy Module (Planned)

**Status:** `planned` (activate via `/mo-ingest` or manually in `mobrain.config.json` and `module.json` once articles/playbooks are distilled).

## Planned Scope
- Jobs-to-be-Done (JTBD) interviews, demand validation, and MVP slicing
- SaaS/agency pricing tiers, unit economics, and packaging playbooks
- Decision-oriented PRDs, RICE/opportunity scoring, and competitor teardown frameworks

## Activation
1. Add `rules/AGENTS.md`, `agents/*.md`, and `skills/*/SKILL.md` (or ingest via `/mo-ingest`).
2. Set `"status": "active"` in `module.json` and `mobrain.config.json`.
3. Run `npm run validate && npm test && npm run sync:all`.
