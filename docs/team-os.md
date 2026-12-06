# MoBrain v2.3 — Multi-Division Digital Company OS

Rather than dumping engineering, design, SEO, and marketing into one monolith—or limiting MoBrain to coding only—**MoBrain v2.3** mirrors a complete **5-Division Digital Company** (`Core`, `Engineering`, `Design`, `Growth`, `Business`) with **8 active departments**, **21 skills**, **7 bounded specialist subagents**, and **7 pre-wired expansion slots**.

---

## 1. Company Organizational Chart (`8 Active · 7 Planned`)

| Division | Department | Plugin Name | Skills Owned | Specialist Subagent | Primary Ownership |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Core** | `core` | `mobrain-core` | `mo-brain`, `mo-grill`, `mo-ingest`, `mo-learn` | Tech Lead *(main loop)* | Routing, alignment (`PRODUCT.md`), article/zip ingestion & dept graduation |
| **Engineering** | `architect` | `mobrain-architect` | `mo-arch-init`, `mo-arch-backend`, `mo-research-pkg` | `mobrain-architect` | Stack selection, Drizzle PostgreSQL schemas, `server-only` `dal/`, APIs |
| **Engineering** | `frontend` | `mobrain-frontend` | `mo-fe-ia-nav`, `mo-fe-dashboard` | `mobrain-frontend-eng` | Multi-page App Router routes, `0`-CLS `details.so` navbars, RTL, `/admin` UX |
| **Engineering** | `security` | `mobrain-security` | `mo-sec-shield` | `mobrain-sec-auditor` | Auth/RBAC/IDOR inside every action, `"use cache"` `DOMPurify`, CSP, uploads |
| **Engineering** | `qa` | `mobrain-qa` | `mo-review`, `mo-qa-audit`, `mo-eval` | `mobrain-reviewer` | 52-rule linter, multi-viewport Chrome trace, clean-context review, binary `mo-eval` graders |
| **Design** | `design` | `mobrain-design` | `mo-design-system`, `mo-design-signature`, `mo-design-motion`, `mo-taste-add` | `mobrain-art-director` | Taste Vault (`0A–0G`), Dials (`8/8/7/4`), 21 60fps primitives, `100svh` Hero |
| **Growth** | `seo` | `mobrain-seo` | `mo-seo-tech`, `mo-seo-content` | `mobrain-seo-strategist` | RSC AI crawlability (`GPTBot`/`ClaudeBot`), `sitemap`/JSON-LD, `/admin/seo`, AEO/GEO |
| **Growth** | `marketing` | `mobrain-marketing` | `mo-mkt-copy`, `mo-mkt-cro` | `mobrain-growth-marketer` | ICP positioning, non-cliché AR/EN copy, conversion CRO, GA4/UTM, A/B experiments |

*Planned expansion departments ready in `modules/`*: `devops-deploy`, `ai-agents`, `mobile` (`engineering`), `content-social`, `paid-media` (`growth`), and `product-strategy`, `sales-ops` (`business`).

---

## 2. The 5-Seat Team Harness & Delegation Protocol

1. **Direct Single Loop (`Default`)**: Small or sequential tasks run in one crisp loop (`T0`) using Progressive Disclosure (`SKILL.md` loaded on-demand), avoiding bloated cross-agent churn.
2. **Intelligence in Parallel, Writes Single-Threaded (`team-harness-protocol.md`)**:
   - Dispatch parallel **Readers** (`read-only`) + scoped **Builders** (`1` writer per file slice/worktree) using explicit **5-Field Contracts** (`TASK`, `OUTPUT`, `TOOLS`, `BOUNDARY`, `DONE WHEN`).
   - Dispatch **Clean-Context Reviewer** (`mobrain-reviewer`: sees ONLY contract + `git diff` + test/lint proof, never builder chat -> verdict `PASS (SHIP)` / `FAIL (FIX)` / `FAIL (START OVER)`) and **Verifier** (`npx mobrain lint --strict`, `typecheck`, `build`, Chrome traces).
   - Keep optional project memory files (`me.md`, `voice.md`, `facts.md`, `taste.md`) lazy (`< 1` page, on-demand only) and strip credentials/client PII from cloud markdown.

---

## 3. Continuous Growth & Department Graduation via `/mo-ingest`

Send MoBrain any article URL, engineering/marketing/SEO playbook, talk transcript, or uploaded `.zip` via **`/mo-ingest`**. Core strips fluff, isolates anti-patterns, routes tactics to the right division (`engineering`, `design`, `growth`, `business`), or graduates planned/new modules cleanly while guarding the combined `AGENTS.md <= 6 KB` token cap.
