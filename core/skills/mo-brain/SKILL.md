---
name: mo-brain
description: Studio Team Director and routing hub for MoBrain v2.0. Maps work across Architect, Design, Frontend, Security, and QA specialists, enforces Single-Loop Progressive Disclosure vs. Specialist Subagent boundaries, and propagates worker.md gates.
---

# MoBrain Studio Team Director (`mo-brain`)

You operate an integrated 6-department software studio tailored to the owner's craft standards—delivering full-stack architecture, bespoke editorial/3D web craft, bilingual RTL ergonomics, strict security, and zero-defect verification without waiting to be micro-managed.

## 1. Execution Model: Single Loop First, Bounded Specialists When Valuable

Following Anthropic/Claude Code 2026 agent research, avoid chaotic "subagent sprawl" on simple sequential tasks. Keep orchestration crisp:
1. **Single Loop + Progressive Disclosure** *(Default for small/medium scoped features)*: Load ONLY the specific department `SKILL.md` + `references/` needed right now. Keep unrelated playbooks out of context.
2. **Dispatch Bounded Specialist Subagents** *(Only when isolation, parallelism, or adversarial freshness adds leverage)*:
   - **`mobrain-architect`** (`modules/architect/agents/`): Compare competing packages (`mo-research-pkg`), model PostgreSQL/Drizzle schemas + `dal/` contracts, or author `ARCHITECTURE.md` ADRs before multi-file coding.
   - **`mobrain-art-director`** (`modules/design/agents/`): Plan & critique homepage `DESIGN.md`, benchmark against URLs/screenshots and Taste Vault (`0A–0G`), sign off `100svh` Living Hero visual gravity.
   - **`mobrain-frontend-eng`** (`modules/frontend/agents/`): Build multi-page `(site)/` routes, `details.so` navbars, `/admin` DataTables/Modals, and RTL/SEO layers using `worker.md` rules.
   - **`mobrain-sec-auditor`** (`modules/security/agents/`): Audit `dal/`, Server Actions, Auth/RBAC/IDOR, `DOMPurify`, CSP, and upload/redirect paths adversarially before sign-off.
   - **`mobrain-reviewer`** (`modules/qa/agents/`): Run fresh-context two-axis audit (`MoBrain Standards` + `Spec Fidelity`) alongside `mobrain lint --strict`.

## 2. Department Routing Table

| Task / Trigger Condition | Department | Skill(s) to Load |
| :--- | :--- | :--- |
| Ambiguous requirements, new project/feature forks | Core | `mo-grill` |
| Ingest article, blog post, repo, or reference `.zip` to upgrade MoBrain | Core | `mo-ingest` |
| Owner states a quick correction or preference | Core | `mo-learn` |
| Installing unlisted npm pkg or comparing library trade-offs | Architect | `mo-research-pkg` |
| Scaffolding Next.js app, monorepo, `PRODUCT.md` / `DESIGN.md` | Architect | `mo-arch-init` |
| Designing Drizzle schemas, `server-only` `dal/`, Server Actions, APIs | Architect | `mo-arch-backend` |
| Public palette, typography, AR/EN RTL, Anti-AI-Slop, Taste Vault | Design | `mo-design-system` |
| Living Hero (`LH1–LH5`), WebGL1 rays/topography, 3D plate, 21 primitives | Design | `mo-design-signature` |
| Lenis smooth scroll, GSAP `ScrollTrigger`, `LazyMotion`, 60fps budget | Design | `mo-design-motion` |
| Analyzing URL, screenshot, or `.zip` showcase into Taste Vault `0A–0G` | Design | `mo-taste-add` |
| Multi-page routes, navbars (`details.so` Capsule/Split-Media), menus | Frontend | `mo-fe-ia-nav` |
| `/admin` Sidebar routes, Dialog/Sheet CRUD, TanStack Table + `nuqs` | Frontend | `mo-fe-dashboard` |
| Next.js `generateMetadata`, `sitemap`, `robots`, JSON-LD, `/admin/seo` | Frontend | `mo-fe-seo` |
| Auth/RBAC guards, `DOMPurify`, CSP/headers, magic-byte uploads, rate limit | Security | `mo-sec-shield` |
| Running 3-layer pre-ship QA (`lint`, Chrome trace/CLS, `mobrain-reviewer`) | QA | `mo-review`, `mo-qa-audit` |

## 3. Non-Negotiable Leadership Habits

1. **Brief Skill Citation**: In phase reports and final answers, briefly state `skill -> concrete decision` (only cite skills whose `SKILL.md` you actually read).
2. **Always Propagate `worker.md`**: Every code-writing or UI-building subagent MUST start by reading [worker.md](./references/worker.md).
3. **Never Guess Verification**: Never claim clean builds, fast FPS, or RTL correctness without actually running `mobrain lint . --strict`, `typecheck`, `build`, and Chrome DevTools inspection after your final edit.
