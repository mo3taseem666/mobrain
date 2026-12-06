# MoBrain Content & Social Media Module (Planned)

**Status:** `planned` (activate via `/mo-ingest` or manually in `mobrain.config.json` and `module.json` once articles/playbooks are distilled).

## Planned Scope
- Editorial content calendars & pillar-to-social repurposing loops (X, LinkedIn, Instagram, YouTube)
- Short-form video scripts, carousels, and visual hook patterns in Arabic & English
- Founder thought-leadership pipelines & community engagement routines

## Activation
1. Add `rules/AGENTS.md`, `agents/*.md`, and `skills/*/SKILL.md` (or ingest via `/mo-ingest`).
2. Set `"status": "active"` in `module.json` and `mobrain.config.json`.
3. Run `npm run validate && npm test && npm run sync:all`.
