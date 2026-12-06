# Active Departments Guide (`v2.3.0`)

A compact reference of all 7 specialist execution departments working alongside `mobrain-core`.

---

## 1. Engineering Division (`architect`, `frontend`, `security`, `qa`)
- **Architect (`modules/architect/` -> `mobrain-architect`)**:
  - `mo-research-pkg`: Evaluates 2–3 maintained npm candidates before unlocking `MOBRAIN_RESEARCHED=1`.
  - `mo-arch-init`: Next.js `--yes` defaults, `(site)/` vs `(admin)/admin/`, Two-Phase Hero-First build flow, local `node_modules/next/dist/docs/`.
  - `mo-arch-backend`: Drizzle schemas, indexed foreign keys, `import "server-only"` `dal/` DTOs, parameterized queries (`F11`), typed `ActionResult` actions (`F12`).
- **Frontend (`modules/frontend/` -> `mobrain-frontend-eng`)**:
  - `mo-fe-ia-nav`: Multi-page routes + **11 bespoke navbar archetypes** (`details.so` capsule/deck, `0.00` CLS), `pathname` reset, `Escape`, focus traps, `Lenis` `<RouteScrollReset />` (`R22`).
  - `mo-fe-dashboard`: `3/0/2/7` Admin density, dedicated sidebar routes, `Dialog`/`Sheet` CRUD (`R07`), TanStack Table + `nuqs` (`R08`), `Sonner` + `AlertDialog` (`F02`).
- **Security (`modules/security/` -> `mobrain-sec-auditor`)**:
  - `mo-sec-shield`: Auth/RBAC/IDOR + Zod inside every Server Action & Route Handler (`F12`, never middleware-only), `"use cache"` `DOMPurify` (`F10`), CSP headers, magic-byte upload checks, rate limits, `isSafeRelativePath()` redirects.
- **QA (`modules/qa/` -> `mobrain-reviewer`)**:
  - `mo-qa-audit` & `mo-review`: 52-rule deterministic scanner (`npx mobrain lint . --strict`), Chrome 4-viewport + RTL + live AR↔EN click + `R22` scroll reset + Performance trace checks, and clean-context review (`contract + diff + test logs` only -> `SHIP / FIX / START OVER`).
  - `mo-eval`: Trace-backed binary `PASS`/`FAIL` graders, blind pairwise comparison, cross-model judge calibration, paired sign-test statistics (`6–0 / 8–1 / 10–2`), and locked-test refinement loops.

---

## 2. Design Division (`modules/design/` -> `mobrain-art-director`)
- **`mo-design-system`**: Anti-AI-Slop public craft (`R01–R05`, non-starter fonts `R09`), distinct AR+EN Display+Body `next/font` pairings (`P09`), airy Arabic rhythm (`leading-[1.36–1.45]`), and Taste Vault **`0A–0G`** (including `0G. Material Flask`).
- **`mo-design-signature`**: Zero-prompt default `DESIGN_VARIANCE=8 | HERO_ALIVE=8 | MOTION_INTENSITY=7 | VISUAL_DENSITY=4` — `>= 5` distinct sections + `>= 3` primitives from our **21-primitive 60fps catalog** (`TopographicMistCanvas`, `RotatingWireframeCanvas`, `HeroVolumetricRays`, `Tilted3DPlate`, `ContextAwareCursor`, etc.).
- **`mo-design-motion`**: `Lenis` + `GSAP` + `<LazyMotion>` (`R10–R16`, `R20–R22`, `P10–P11`), pinned dwell-cadence `clip-path` wipes, and zero-paint Hero discipline.
- **`mo-taste-add`**: Captures URLs, screenshots, or `.zip` references into `taste-vault.md`.

---

## 3. Growth Division (`seo` & `marketing`)
- **SEO (`modules/seo/` -> `mobrain-seo-strategist`)**:
  - `mo-seo-tech`: Server RSC crawlability for Google + AI bots (`GPTBot`/`ClaudeBot`/`PerplexityBot`), `metadataBase`, `generateMetadata()`, dynamic `sitemap.ts`/`robots.ts`, bilingual `hreflang`, single-hop `301`s, XSS-safe JSON-LD, `/admin/seo` GSC/GA4 + SERP Preview + redirects.
  - `mo-seo-content`: Tri-Modal **SEO + AEO + GEO** — native AR/EN keyword intent (Gulf/Egypt/MSA, no literal translations), Pillar-Cluster internal linking, `40–60`w answer-first blocks, programmatic quality gates, E-E-A-T, and Information Gain for LLM citations.
- **Marketing (`modules/marketing/` -> `mobrain-growth-marketer`)**:
  - `mo-mkt-copy`: ICP positioning canvas, non-cliché AR/EN brand voice, landing copy blueprints, pricing/offer framing, lifecycle emails & launch sequences.
  - `mo-mkt-cro`: Hero/form/signup/pricing friction audits, `AARRR` bottlenecks, clean `(site)/` GA4/UTM event schemas, and prioritized **ICE** A/B test cards.
