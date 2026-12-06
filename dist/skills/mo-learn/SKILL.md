---
name: mo-learn
description: Continuous self-learning skill for MoBrain. Use whenever the owner corrects an agent mistake, adds a new ban/preference, likes a pattern, or wants to persist a quick lesson into MoBrain permanently. For deep articles, URLs, repos, or reference zips, route to mo-ingest.
---

# MoBrain Self-Learning Loop (`mo-learn`)

Every correction or preference should permanently upgrade the right MoBrain department so the owner never repeats themselves. For external engineering/design articles, tutorials, GitHub repos, or uploaded code archives, invoke **`mo-ingest`** instead of ad-hoc copying.

## Procedure

1. **Capture the Lesson**: Restate the exact rule, preference, ban, or architectural choice in 1–2 crisp sentences (with bad vs. good code if applicable).
2. **Route to the Owning Department (`modules/`)**:

   | Lesson Category | Owning Department | Target File(s) |
   | :--- | :--- | :--- |
   | Team workflow, grilling, or knowledge capture | Core (`core/`) | `core/rules/AGENTS.md` or `core/skills/*/SKILL.md` |
   | Stack choices, Next.js setup, Drizzle/DAL/API contracts | Architect (`modules/architect/`) | `config/approved-stack.json` or `modules/architect/skills/*/references/*` |
   | Typography, colors, AI-slop bans, RTL, 3D Hero, WebGL, motion | Design (`modules/design/`) | `modules/design/skills/mo-design-system/references/ai-slop-catalog.md`, `taste-vault.md`, or `mo-design-signature/references/*` |
   | Navigation/menus, multi-page IA, `/admin` UX | Frontend (`modules/frontend/`) | `modules/frontend/skills/mo-fe-ia-nav\|mo-fe-dashboard/references/*` |
   | Technical SEO, RSC crawlability, AEO/GEO, keywords | SEO (`modules/seo/`) | `modules/seo/skills/mo-seo-tech\|mo-seo-content/references/*` |
   | Positioning, AR/EN copy, CRO, GA4/UTM, A/B tests | Marketing (`modules/marketing/`) | `modules/marketing/skills/mo-mkt-copy\|mo-mkt-cro/references/*` |
   | Auth/RBAC, CSP headers, XSS/SQLi, uploads, rate limits | Security (`modules/security/`) | `modules/security/skills/mo-sec-shield/references/*` |
   | Verification checks, browser rubrics, reviewer criteria | QA (`modules/qa/`) | `modules/qa/skills/mo-qa-audit/references/*` or `modules/qa/agents/mobrain-reviewer.md` |
   | Graduating a planned department (`growth`/`business`) | Core + New Module | Invoke `mo-ingest` graduation checklist -> `mobrain.config.json` |
   | Mechanically detectable violation | Linter (`scripts/`) | Add rule to `scripts/mobrain-lint.mjs` + test fixture in `tests/run-tests.mjs` + `docs/lint-rules.md` |

3. **Enforce Progressive Disclosure & Budgets**:
   - Keep combined active `rules/AGENTS.md` strictly `<= 5,500` bytes (`<= 6 KB` hard validator cap). Put deep templates and examples inside `references/*.md`.
   - Keep every `SKILL.md` `<= 300` lines and frontmatter `description <= 420` chars.
4. **Validate, Test & Sync**:
   ```bash
   cd <mobrain-repo> && npm run validate && npm test && npm run sync:all
   ```
5. **Report Clearly**: List updated department files, any new lint rule ID, and confirm `validate`, `test`, and `sync:all` passed.
