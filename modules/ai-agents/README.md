# MoBrain AI Agents Module (Planned)

**Status:** `planned` (activate in `mobrain.config.json` and `module.json` once built).

## Planned Scope
- Official Gemini / OpenAI / Anthropic SDK patterns (never legacy SDKs)
- Structured outputs, tool schemas, streaming UX, and rate-limit retries
- Eval harnesses, prompt regression suites, and multi-agent orchestration

## Activation
1. Add `rules/AGENTS.md` and `skills/*/SKILL.md` inside this directory.
2. Set `"status": "active"` in `module.json` and `mobrain.config.json`.
3. Run `npm run validate && npm run sync:all`.
