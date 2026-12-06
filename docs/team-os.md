# MoBrain v2.1 — Multi-Division Digital Company OS

Rather than dumping engineering, design, SEO, and marketing into one monolith—or limiting MoBrain to coding only—**MoBrain v2.1** mirrors a complete **5-Division Digital Company** (`Core`, `Engineering`, `Design`, `Growth`, `Business`) with **8 active departments**, **20 skills**, **7 bounded specialist subagents**, and **7 pre-wired expansion slots**.

---

## 1. Company Organizational Chart (`8 Active · 7 Planned`)

| Division | Department | Plugin Name | Skills Owned | Specialist Subagent | Primary Ownership |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Core** | `core` | `mobrain-core` | `mo-brain`, `mo-grill`, `mo-ingest`, `mo-learn` | Tech Lead *(main loop)* | Routing, alignment (`PRODUCT.md`), article/zip ingestion & dept graduation |
| **Engineering** | `architect` | `mobrain-architect` | `mo-arch-init`, `mo-arch-backend`, `mo-research-pkg` | `mobrain-architect` | Stack selection, Drizzle PostgreSQL schemas, `server-only` `dal/`, APIs |
| **Engineering** | `frontend` | `mobrain-frontend` | `mo-fe-ia-nav`, `mo-fe-dashboard` | `mobrain-frontend-eng` | Multi-page App Router routes, `0`-CLS `details.so` navbars, RTL, `/admin` UX |
| **Engineering** | `security` | `mobrain-security` | `mo-sec-shield` | `mobrain-sec-auditor` | Auth/RBAC/IDOR inside every action, `"use cache"` `DOMPurify`, CSP, uploads |
| **Engineering** | `qa` | `mobrain-qa` | `mo-review`, `mo-qa-audit` | `mobrain-reviewer` | 47-rule linter, multi-viewport + RTL Chrome trace, `R22` scroll reset, 2-axis review |
| **Design** | `design` | `mobrain-design` | `mo-design-system`, `mo-design-signature`, `mo-design-motion`, `mo-taste-add` | `mobrain-art-director` | Taste Vault (`0A–0G`), Dials (`8/8/7/4`), 21 60fps primitives, `100svh` Hero |
| **Growth** | `seo` | `mobrain-seo` | `mo-seo-tech`, `mo-seo-content` | `mobrain-seo-strategist` | RSC AI crawlability (`GPTBot`/`ClaudeBot`), `sitemap`/JSON-LD, `/admin/seo`, AEO/GEO |
| **Growth** | `marketing` | `mobrain-marketing` | `mo-mkt-copy`, `mo-mkt-cro` | `mobrain-growth-marketer` | ICP positioning, non-cliché AR/EN copy, conversion CRO, GA4/UTM, A/B experiments |

*Planned expansion departments ready in `modules/`*: `devops-deploy`, `ai-agents`, `mobile` (`engineering`), `content-social`, `paid-media` (`growth`), and `product-strategy`, `sales-ops` (`business`).

---

## 2. Single-Loop vs. Specialist Subagent Rule

1. **Direct Single Loop (`Default`)**: Small or sequential tasks run in one crisp loop using Progressive Disclosure (`SKILL.md` loaded on-demand), avoiding token-heavy agent handoff bloat.
2. **Spawn Specialists (`Parallel / Isolated / Adversarial`)**:
   - Dispatch `mobrain-architect` + `mobrain-art-director` upfront for `ARCHITECTURE.md` and `DESIGN.md` / Hero sign-off.
   - Dispatch `mobrain-frontend-eng` for UI implementation paired with `mobrain-seo-strategist` + `mobrain-growth-marketer` for search/AEO/GEO structure & conversion copy.
   - Dispatch `mobrain-sec-auditor` and `mobrain-reviewer` in fresh context before release (`PASS` verdict + `mobrain lint . --strict`).

---

## 3. Continuous Growth & Department Graduation via `/mo-ingest`

Send MoBrain any article URL, engineering/marketing/SEO playbook, talk transcript, or uploaded `.zip` via **`/mo-ingest`**. Core strips fluff, isolates anti-patterns, routes tactics to the right division (`engineering`, `design`, `growth`, `business`), or graduates planned/new modules cleanly while guarding the combined `AGENTS.md <= 6 KB` token cap.
