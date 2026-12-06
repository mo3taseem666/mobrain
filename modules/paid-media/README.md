# MoBrain Paid Media & Ads Module (Planned)

**Status:** `planned` (activate via `/mo-ingest` or manually in `mobrain.config.json` and `module.json` once articles/playbooks are distilled).

## Planned Scope
- Google Search/PMax, Meta, LinkedIn & TikTok campaign naming and funnel segmentation
- Creative hook/angle testing matrices & ad-to-landing message match audits (`mo-mkt-cro`)
- Server-side Conversion API (CAPI) hygiene, budget pacing, and CPA/ROAS stop-loss rules

## Activation
1. Add `rules/AGENTS.md`, `agents/*.md`, and `skills/*/SKILL.md` (or ingest via `/mo-ingest`).
2. Set `"status": "active"` in `module.json` and `mobrain.config.json`.
3. Run `npm run validate && npm test && npm run sync:all`.
