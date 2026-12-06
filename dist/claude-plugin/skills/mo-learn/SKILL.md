---
name: mo-learn
description: Continuous self-learning skill for MoBrain. Use whenever the owner corrects an agent mistake, adds a new ban/preference, likes a pattern, or wants to persist a quick lesson into MoBrain permanently. For deep articles, URLs, repos, or reference zips, route to mo-ingest.
---

# MoBrain Self-Learning Loop (`mo-learn`)

Every correction or preference should permanently upgrade the right MoBrain department so the owner never repeats themselves. For external engineering/design articles, tutorials, GitHub repos, or uploaded code archives, invoke **`mo-ingest`** instead of ad-hoc copying.

## Failure-to-Harness Procedure

Treat every repeated correction or miss using **Mitchell Hashimoto's Failure-to-Harness loop**: `failure seen -> name the missing piece -> turn it into a permanent Rule + Why, test, lint check, or hook -> commit & sync so every future run inherits it`.

1. **Capture the Lesson with a "Rule + Why" Clause**: Restate the rule in 1–2 crisp sentences AND state **why** it matters (`"Never estimate numbers, because leadership forwards tables to investors"`)—explaining the *why* lets agents generalize cleanly to unseen edge cases.
2. **Update the Brief, Not Just the Chat Output**: When an output misses, fix the owning skill/brief rather than only patching text manually once.
3. **Route to the Owning Department (`modules/`)**:

   | Lesson Category | Owning Department | Target File(s) |
   | :--- | :--- | :--- |
   | Team workflow, grilling, or knowledge capture | Core (`core/`) | `core/rules/AGENTS.md` or `core/skills/*/SKILL.md` |
   | Stack choices, Next.js setup, Drizzle/DAL/API contracts | Architect (`modules/architect/`) | `config/approved-stack.json` or `modules/architect/skills/*/references/*` |
   | Typography, colors, AI-slop bans, RTL, 3D Hero, WebGL, motion | Design (`modules/design/`) | `modules/design/skills/mo-design-system/references/ai-slop-catalog.md`, `taste-vault.md`, or `mo-design-signature/references/*` |
   | Navigation/menus, multi-page IA, `/admin` UX | Frontend (`modules/frontend/`) | `modules/frontend/skills/mo-fe-ia-nav\|mo-fe-dashboard/references/*` |
   | Technical SEO, RSC crawlability, AEO/GEO, keywords | SEO (`modules/seo/`) | `modules/seo/skills/mo-seo-tech\|mo-seo-content/references/*` |
   | Positioning, AR/EN copy, CRO, GA4/UTM, A/B tests | Marketing (`modules/marketing/`) | `modules/marketing/skills/mo-mkt-copy\|mo-mkt-cro/references/*` |
   | Auth/RBAC, CSP headers, XSS/SQLi, uploads, rate limits | Security (`modules/security/`) | `modules/security/skills/mo-sec-shield/references/*` |
   | Verification checks, browser rubrics, binary skill evals | QA (`modules/qa/`) | `modules/qa/skills/mo-qa-audit\|mo-eval/references/*` or `modules/qa/agents/mobrain-reviewer.md` |
   | Graduating a planned department (`growth`/`business`) | Core + New Module | Invoke `mo-ingest` graduation checklist -> `mobrain.config.json` |
   | Mechanically detectable violation | Linter (`scripts/`) | Add rule to `scripts/mobrain-lint.mjs` + test fixture in `tests/run-tests.mjs` + `docs/lint-rules.md` |

4. **Enforce Progressive Disclosure & Budgets**:
   - Keep combined active `rules/AGENTS.md` strictly `<= 5,500` bytes (`<= 6 KB` hard validator cap). Put deep templates and examples inside `references/*.md` (never bloat always-on files with info agents can infer from code).
   - Keep every `SKILL.md` `<= 300` lines and frontmatter `description <= 420` chars.
5. **Batch Proposal Mode ("Dreaming" Review for Unattended Audits)**:
   - When auditing multiple past sessions asynchronously without live approval, NEVER silently rewrite rules—write proposed diffs to `proposed/<date>.md` (flagging any conflicting/stale lines) for owner sign-off first.
6. **Validate, Test & Sync**:
   ```bash
   cd <mobrain-repo> && npm run validate && npm test && npm run sync:all
   ```
7. **Report Clearly**: List updated department files, any new lint rule ID, and confirm `validate`, `test`, and `sync:all` passed.
