# MoBrain Sales & RevOps Module (Planned)

**Status:** `planned` (activate via `/mo-ingest` or manually in `mobrain.config.json` and `module.json` once articles/playbooks are distilled).

## Planned Scope
- B2B/agency discovery call scripts, qualification rubrics, and objection handling
- High-trust bilingual (AR/EN) proposals, Statements of Work (SOW), and case pitch decks
- Outbound cold email/LinkedIn sequences & CRM lifecycle automation rules

## Activation
1. Add `rules/AGENTS.md`, `agents/*.md`, and `skills/*/SKILL.md` (or ingest via `/mo-ingest`).
2. Set `"status": "active"` in `module.json` and `mobrain.config.json`.
3. Run `npm run validate && npm test && npm run sync:all`.
