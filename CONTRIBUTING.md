# Contributing to MoBrain

MoBrain is designed as a lean, testable **Single Source of Truth** for AI coding agent skills, rules, mechanical linters, and lifecycle hooks. Keep every change clean, verified, and free of bloat.

## Ground Rules

1. **Zero Runtime Dependencies**: Root CLI, sync, lint, validate, and hook scripts must use pure Node.js built-ins (`node:*`, targeting Node >= 22) with zero third-party `dependencies`.
2. **Respect Context Budgets**:
   - Keep `rules/AGENTS.md` files under **6 KB** with **no YAML frontmatter**.
   - Keep every `SKILL.md` under **300 lines**; put detailed catalogs, schemas, and code patterns inside `references/`.
   - Keep `plugin.suggestedPrompts` at **<= 3** items and use only supported Antigravity `plugin.json` fields.
3. **No Hardcoded Machine Paths**: Never commit local `/home/<user>/...` or machine-specific paths inside skills, config, scripts, or docs. Use `<mobrain-repo>`, `$MOBRAIN_HOME`, or `npx mobrain`.
4. **Test Every Lint Rule**: Any new rule added to `scripts/mobrain-lint.mjs` MUST include a failing fixture in `tests/fixtures/bad-ai-slop-site/` (or dedicated test case) AND confirm zero false positives against `tests/fixtures/clean-mobrain-site/`.

## Development Workflow

```bash
# 1. Edit skills, rules, hooks, or scripts
# 2. Validate manifests, line/byte budgets, and markdown links
npm run validate

# 3. Run all automated tests (Node built-in test runner)
npm test

# 4. Regenerate portable outputs and local Antigravity plugins
npm run sync:all

# 5. Verify clean npm tarball contents
npm pack --dry-run
```

Ensure `dist/` and `.claude-plugin/marketplace.json` remain committed in sync with source modules (`npm run sync:dist`).
