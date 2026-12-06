# MoBrain v2.0 — 6-Department Studio Team OS

Rather than dumping architecture, typography, animations, DB security, and QA checklists into one monolithic plugin (`modules/websites`), **MoBrain v2.0** splits expertise cleanly like a principal software studio—pairing **Single-Loop Progressive Disclosure** (for crisp speed) with **5 Bounded Specialist Subagents** (when isolation, parallelism, or adversarial review pays off).

---

## 1. Team Organizational Chart

| Department | Plugin Name | Skills Owned | Specialist Subagent | Primary Ownership |
| :--- | :--- | :--- | :--- | :--- |
| **Core** | `mobrain-core` | `mo-brain`, `mo-grill`, `mo-learn`, **`mo-ingest`** | Tech Lead *(main loop)* | Routing, alignment (`PRODUCT.md`), article/repo ingestion, subagent `worker.md` floors |
| **Architect** | `mobrain-architect` | `mo-arch-init`, `mo-arch-backend`, `mo-research-pkg` | `mobrain-architect` | Package research, Drizzle PostgreSQL schemas, `server-only` `dal/`, Server Actions/APIs |
| **Design** | `mobrain-design` | `mo-design-system`, `mo-design-signature`, `mo-design-motion`, `mo-taste-add` | `mobrain-art-director` | Taste Vault (`0A–0G`), Dials (`8/8/7/4`), 21-primitive 60fps craft, `100svh` Living Hero, Lenis/GSAP |
| **Frontend** | `mobrain-frontend` | `mo-fe-ia-nav`, `mo-fe-dashboard`, `mo-fe-seo` | `mobrain-frontend-eng` | Multi-page App Router routes, `0`-CLS `details.so` navbars, RTL logic, `/admin` UX, SEO/GSC |
| **Security** | `mobrain-security` | `mo-sec-shield` | `mobrain-sec-auditor` | Auth/RBAC/IDOR inside every action, `"use cache"` `DOMPurify`, CSP headers, magic-byte uploads |
| **QA** | `mobrain-qa` | `mo-review`, `mo-qa-audit` | `mobrain-reviewer` | 47-rule strict linter, multi-viewport + RTL Chrome trace, route scroll reset (`R22`), two-axis review |

---

## 2. Single-Loop vs. Specialist Subagent Rule

1. **Direct Single Loop (`Default`)**: Small edits or tight sequential tasks run inside one loop using Progressive Disclosure (`SKILL.md` loaded on-demand), avoiding unnecessary subagent handoff overhead.
2. **Spawn Specialists (`Parallel / Isolated / Adversarial`)**:
   - Dispatch `mobrain-architect` + `mobrain-art-director` upfront for `ARCHITECTURE.md` and `DESIGN.md` / Hero sign-off.
   - Dispatch `mobrain-frontend-eng` for parallel UI route implementation.
   - Dispatch `mobrain-sec-auditor` and `mobrain-reviewer` in fresh context before release (`PASS` verdict + `mobrain lint . --strict`).

---

## 3. Continuous Evolution via `/mo-ingest`

Send MoBrain any article URL, engineering talk, repository, or uploaded `.zip` reference via **`/mo-ingest`** (or `"ingest this article"`). The Core pipeline filters fluff, extracts numeric thresholds & hardened 60fps code primitives, routes each insight to the owning department (`architect`, `design`, `frontend`, `security`, or `qa`), checks combined `AGENTS.md <= 6 KB`, runs tests, and syncs everywhere automatically.
