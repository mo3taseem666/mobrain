---
name: mo-ingest
description: User- and model-invoked Knowledge Ingestion Pipeline. Use whenever the owner shares an article, URL, video transcript, repo, or zip across Engineering, Design, SEO, Marketing, Product, or Sales to upgrade or graduate MoBrain departments.
---

# MoBrain Article & Reference Ingestion Pipeline (`mo-ingest`)

Turn high-signal engineering, design, SEO, AEO/GEO, marketing, CRO, product, or sales articles, talks, repos, and `.zip` references into permanent, token-efficient MoBrain upgrades—never bloated copy-paste markdown.

## Five-Stage Ingestion Pipeline

### Stage 1 — Inspect & Read the Real Source
- If given a **URL**: extract/read it cleanly with `tavily_extract` or `read_url`/browser (never invent unvisited sections from snippets).
- If given a **`.zip` / folder / repo**: unpack into scratch storage, inspect its real architecture, CSS tokens, animation curves, shaders, state flow, and dependencies (`package.json`).
- Identify any **anti-patterns or performance regressions** inside the source BEFORE adopting it (e.g., `backdrop-filter` blur stacks, un-culled WebGL `rAF`, `scroll-behavior: smooth` fighting `Lenis`, layout animations, missing auth guards).

### Stage 2 — Signal vs. Fluff Filter (Keep Strictly Actionable Craft)
Discard motivational filler and vague prose. Keep only:
1. Concrete **architectural decisions, heuristics, or numeric thresholds** (e.g., exact easing curve, pixel ratio cap, byte cap, failure mode).
2. **Code patterns / primitives** hardened for 60fps, RTL/LTR safety, accessibility, and zero SSR errors.
3. **Mechanical lint candidates** (deterministic bad patterns that regex/AST scanning can catch reliably with near-zero false positives).

### Stage 3 — Route Changes by Owning Department
Ask *"Which specialist owns this decision during future builds?"*:
- **Visual Direction / Palette / Contrast / Taste Benchmark** -> `modules/design/skills/mo-design-system/references/taste-vault.md` (`<!-- TASTE_VAULT_CUSTOM_ENTRIES -->`) or `ai-slop-catalog.md` / `design-directions.md` (pair with `mo-taste-add` when capturing visual references).
- **Interactive UI / 3D / WebGL / Shader Primitive** -> `modules/design/skills/mo-design-signature/references/signature-primitives-catalog.md` (+ `living-hero-choreography.md` if Hero-level), hardened to `R20`/`R21`.
- **Scroll Choreography / GSAP / Lenis / Timing** -> `modules/design/skills/mo-design-motion/references/*`.
- **Navbar / Multi-Page IA / `/admin` UX** -> `modules/frontend/skills/mo-fe-ia-nav|mo-fe-dashboard/references/*`.
- **Technical SEO / AEO / GEO / AI Search / Content Architecture** -> `modules/seo/skills/mo-seo-tech|mo-seo-content/references/*`.
- **Positioning / Bilingual Copywriting / CRO / Funnels / Analytics** -> `modules/marketing/skills/mo-mkt-copy|mo-mkt-cro/references/*`.
- **Stack Choice / DB Schema / Backend Contracts / Caching** -> `config/approved-stack.json` or `modules/architect/skills/mo-arch-backend/references/*`.
- **Auth / Headers / Validation / Security** -> `modules/security/skills/mo-sec-shield/references/*`.
- **Browser QA / Review Axis** -> `modules/qa/skills/mo-qa-audit/references/browser-audit-rubric.md` or `modules/qa/agents/mobrain-reviewer.md`.
- **Deterministic Enforcement (High-Leverage!)** -> `scripts/mobrain-lint.mjs` + test fixture in `tests/run-tests.mjs` + `docs/lint-rules.md`.
- **Subagent Role Boundary Change** -> owning department `agents/*.md` (`architect`, `art-director`, `frontend-eng`, `sec-auditor`, `seo-strategist`, `growth-marketer`, `reviewer`).

### Graduating Planned or New Company Departments (Auto-Expansion)
When ingested articles establish a substantial, recurring discipline currently parked as `planned` (`content-social`, `paid-media`, `product-strategy`, `sales-ops`, `devops-deploy`, `ai-agents`, `mobile`) or introduce a brand-new company function:
1. Create or activate `modules/<dept>/`:
   - `module.json` (`"status": "active"`, `"version": matching package.json`, `<= 3` prompts)
   - `rules/AGENTS.md` (ultra-compact `< 450` bytes so total active `AGENTS.md` stays `<= 5,500` bytes)
   - `agents/<specialist>.md` (YAML `name` + `description <= 420` chars)
   - `skills/<prefix>-<topic>/SKILL.md` (`<= 300` lines) + deep `references/*.md`
2. Register `"division"` in `mobrain.config.json` (`core` | `engineering` | `design` | `growth` | `business`), add a routing row in `mo-brain/SKILL.md` & `core/rules/AGENTS.md`, and extend `tests/run-tests.mjs`.

### Stage 4 — Enforce Token-Budget & De-Duplication Discipline
- Prefer putting deep details inside `references/*.md` (loaded only when needed via Progressive Disclosure) rather than stuffing always-on `rules/AGENTS.md`.
- Keep combined `rules/AGENTS.md` across ALL active modules strictly **`<= 5,500` bytes**, every `SKILL.md` `<= 300` lines, and `description <= 420` chars.
- Never duplicate an existing rule—upgrade or merge cleanly with cross-references.

### Stage 5 — Verify, Sync & Emit Ingestion Receipt
1. Run `cd <mobrain-repo> && npm run validate && npm test && npm run sync:all && node bin/mobrain.mjs doctor`.
2. Summarize cleanly to the owner as an **Ingestion Receipt**:
   - **Extracted Insights** (what high-signal ideas were kept)
   - **Rejected / Hardened Anti-Patterns** (what traps in the source were fixed before adoption)
   - **Upgraded Departments & Files** (links to every modified/new file + any new lint rule/test)
   - **Checks Status** (`validate`, `tests`, `AGENTS.md` byte budget, `sync:all`).
