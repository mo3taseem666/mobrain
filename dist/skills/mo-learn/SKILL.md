---
name: mo-learn
description: Continuous self-learning skill for MoBrain. Use whenever the owner corrects an agent mistake, adds a new ban/preference, likes a pattern, or wants to persist a lesson into MoBrain permanently.
---

# MoBrain Self-Learning Loop (`mo-learn`)

Every correction or insight from a real project should upgrade MoBrain permanently so the owner never repeats themselves.

## Procedure

1. **Capture the Lesson**: Restate the exact rule, preference, ban, or pattern in 1–2 concrete sentences (include a bad vs. good code example if applicable).
2. **Classify the Right Destination inside `<mobrain-repo>`** (or `$MOBRAIN_HOME`):

   | What Changed | Target File(s) |
   | :--- | :--- |
   | Universal engineering habit | `core/rules/AGENTS.md` or relevant `core/skills/*/SKILL.md` |
   | Website visual rule / AI tell ban | `modules/websites/skills/mo-web-design/references/ai-slop-catalog.md` (+ `SKILL.md` if high priority) |
   | Dashboard UX / table / modal rule | `modules/websites/skills/mo-web-dashboard/references/dashboard-ux-laws.md` |
   | Navbar or routing rule | `modules/websites/skills/mo-web-ia-nav/references/navbar-craft-patterns.md` |
   | SEO or GSC requirement | `modules/websites/skills/mo-web-seo/references/nextjs-seo-checklist.md` or `cms-seo-schema.md` |
   | Mechanically detectable pattern | Add a regex/AST check to `scripts/mobrain-lint.mjs` + test case in `tests/run-tests.mjs` |
   | Approve or ban an npm package | `config/approved-stack.json` |
   | New visual inspiration site | Delegate to `mo-taste-add` (`taste-vault.md`) |

3. **Respect Budget & Disclosure Constraints**:
   - Never bloat `rules/AGENTS.md` (must stay `<= 6 KB`). Put deep examples and catalogs in `references/`.
   - Keep every `SKILL.md` concise (`<= 300 lines`).
4. **Validate & Sync**:
   ```bash
   cd <mobrain-repo> && npm run validate && npm test && npm run sync:all
   ```
5. **Report Clearly**: Tell the owner which file(s) were updated, whether a mechanical `mobrain-lint` rule was added, and confirm that plugins and portable skills were re-synced.
