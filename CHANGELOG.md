# Changelog

All notable changes to **MoBrain** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.3.0] - 2026-12-06

### Added & Hardened — 2-Round Real-World Stress-Test Lab (`52` Lint Rules, Security/Wrapper Gates & Growth Specs)
- **Expanded Mechanical Scanner to 52 Rules (`scripts/mobrain-lint.mjs`: `15` Floor, `24` Reflex, `13` Finish)**:
  - **`F13-UNPROTECTED-API-ROUTE`**: Flags mutating API Route Handlers (`POST`/`PUT`/`PATCH`/`DELETE`) missing Zod validation or server-side auth/RBAC checks (`// mobrain-public-route:` required for signed webhooks).
  - **`F14-OPEN-REDIRECT`**: Catches unvalidated user-supplied `next`/`callbackUrl`/`returnUrl` parameters passed directly to `redirect()` or `NextResponse.redirect()` without `isSafeRelativePath()`.
  - **`F15-DAL-MISSING-SERVER-ONLY`**: Blocks `dal/` database repositories touching `db`/`drizzle` without `import "server-only";`.
  - **Arabic `R05-GENERIC-AI-COPY`**: Expanded AI-cliché detection to Arabic fluff (`نرتقي بأعمالك`, `نحو مستقبل [رقمي ]مشرق`, `تجربة استثنائية لا مثيل لها`, `قم بفتح الإمكانيات`, `حلول مبتكرة بلا حدود`).
  - **`R23-ANALYTICS-ADMIN-OR-PII`**: Flags `GoogleAnalytics`/`GoogleTagManager` or `gtag`/`fbq`/`clarity` calls (including optional-chaining `gtag?.(`) mounted inside `/admin`, plus raw PII keys (`email`/`phone`/`password`/`streetAddress`) inside analytics event payloads.
  - **`R24-DAL-WIDE-USER-SELECT`**: Flags bare `db.select().from(users/accounts)` calls risking `passwordHash` or token exposure instead of explicit narrow column DTO projections.
- **Hardened `research-install-gate.mjs` PreToolUse Bypass Defense**:
  - Added iterative wrapper stripping for `command`, `sudo`, `corepack`, and `npx <pm>` (`pnpm`/`yarn`/`bun`) so discouraged/unlisted installs cannot slip past wrapped commands while preserving explicit `env MOBRAIN_RESEARCHED=1` unlocks.
- **Department Skill Upgrades Proven Across Live Scenarios A–D (`27/27` Tests)**:
  - **`mo-seo-tech`**: Enforced `htmlLimitedBots` RSC streaming config (`next.config.ts`), true root SSR `html[lang]/[dir]`, `permanentRedirect()` (`308`) over temporary redirects, explicit `404`/`noindex` invalid-locale metadata, single-separator `<title>` templates, and `FAQPage` JSON-LD parity.
  - **`mo-seo-content`**: Enforced real Markdown heading hierarchy (`### H3` -> `40–60`w answer blocks for AEO parity) and Single-Source-of-Truth count/slug synchronization across navigation and hero data.
  - **`mo-mkt-cro`**: Added pre-experiment hygiene gate (zero 404 hero links, concrete Arabic SLA microcopy, `16px+` mobile inputs) and canonical `snake_case` PII-free GA4 event naming (`lead_form_submit`, `cta_primary_click`).
  - **`mo-sec-shield`**: Added explicit `F13` API route handler guard rules, async Server Component `/admin/layout.tsx` checks, and tenant-scoped `.where()` rules on `DELETE`/`UPDATE`.

## [2.2.0] - 2026-12-06

### Added & Hardened — Harness Engineering, Binary Skill Evals (`mo-eval`) & Context Memory Discipline
*Ingested & battle-hardened from **@0xPontiuz** ("Harness Engineering: How to Build AI Agent Teams That Actually Work") & **@gregisenberg** ("How to get dangerously good with AI agents", hardened with Semanalia's statistical audit):*
- **5-Seat Multi-Agent Team Harness (`core/skills/mo-brain/references/team-harness-protocol.md`)**:
  - Formalized **Lead / Reader (parallel, read-only) / Builder (`1` writer per file slice/worktree) / Clean-Context Reviewer / Verifier** ("Intelligence in parallel, writes single-threaded"), mandatory **5-Field Delegation Contracts** (`TASK`, `OUTPUT`, `TOOLS`, `BOUNDARY`, `DONE WHEN`), shared state files (`PLAN.md`, append-only `DECISIONS.md`, `PROGRESS.md`, `< 1`-page `HANDOFF.md`), `T0 -> T3` escalation, hard exit on budget hits, and draft-first automation gates (`10` clean runs before auto-send).
- **New `mo-eval` Skill (`modules/qa/skills/mo-eval/`)**:
  - Added binary `PASS`/`FAIL` grading rubrics (`3–6` real-failure questions, banning `1–5` scales), blind pairwise A/B grading, cross-model judge calibration (`10` manual cases), `3x` variance + cost logging, **statistically hardened paired sign-test acceptance (`6–0`, `8–1`, `10–2` at `p < 0.05` — rejecting `+18` random-noise overfitting)**, and locked-test (`cases/` + `holdouts/` + `grader.md` read-only) iteration loops.
- **Hardened Clean-Context Reviewer (`mobrain-reviewer.md`) & Core Workflows (`mo-grill`, `mo-learn`, `mo-taste-add`, `mo-mkt-copy`)**:
  - Enforced strict clean-context reviewer isolation (contract + `git diff` + proof ONLY), evidence-backed `"done"` claims, and `PASS (SHIP)` / `FAIL (FIX)` / `FAIL (START OVER)` verdicts.
  - Upgraded `mo-grill` with **5-Part New-Hire Briefs** + **Anti-Sycophancy Pushback**, `mo-learn` with **Failure-to-Harness** + `"Rule + Why"` + `proposed/` batch dreaming, `mo-taste-add` with rejection-driven taste logs, and `mo-mkt-copy` with lazy `< 1`-page `voice.md`/`facts.md` discipline banning secrets/PII in cloud files and bloated prompt-cost context dumps (`21` total skills, `24/24` tests passing).

## [2.1.0] - 2026-12-06

### Added & Changed — Multi-Division Digital Company OS (`SEO` & `Marketing` Active)
- **5-Division Company Topology (`15` Modules: `8` Active Departments, `7` Planned, `20` Skills, `7` Specialists)**:
  - Organized `mobrain.config.json` with explicit `"division"` fields (`core`, `engineering`, `design`, `growth`, `business`) and added per-module + combined `AGENTS.md` byte checks (`<= 1800` per module, `5296 <= 5500` combined across all 8 active modules) in `scripts/validate.mjs`.
  - **Graduated `seo` into a Dedicated Growth Department (`modules/seo/` · `mobrain-seo-strategist`)**:
    - Moved `mo-fe-seo` -> `mo-seo-tech` and upgraded it with 2026 AI Crawler / RSC Renderability (`GPTBot`, `ClaudeBot`, `PerplexityBot`, single-hop `301`s, dense JSON-LD parity).
    - Added `mo-seo-content` (`references/seo-aeo-geo-playbook.md`) covering Tri-Modal **SEO + AEO + GEO** (native Gulf/Egypt/MSA Arabic vs. English intent, Pillar-Cluster internal links, 40–60w answer-first blocks, Information Gain & E-E-A-T).
  - **Created Dedicated `marketing` Department (`modules/marketing/` · `mobrain-growth-marketer`)**:
    - Added `mo-mkt-copy` (`references/positioning-and-copy-playbook.md`) covering ICP positioning, non-cliché AR/EN copywriting, landing blueprints, email sequences, and launches.
    - Added `mo-mkt-cro` (`references/cro-funnels-and-analytics.md`) covering page/form/pricing conversion friction audits, consent-safe GA4/UTM event taxonomy, `AARRR` diagnostics, and ICE-ranked A/B test cards.
  - **Added 4 Planned Expansion Departments**: `content-social`, `paid-media` (`growth`), and `product-strategy`, `sales-ops` (`business`), alongside existing `devops-deploy`, `ai-agents`, and `mobile`.
  - **Upgraded `/mo-ingest` & CLI `--divisions` Filtering**: Taught `mo-ingest` to route cross-company playbooks and graduate planned/new departments on demand; added `--divisions <csv>` filtering to `scripts/sync.mjs` and `bin/mobrain.mjs` (`doctor` & `install`), plus automated coverage (`24/24` tests passing).

## [2.0.0] - 2026-12-06

### Breaking & Changed — 6-Department Studio Team OS
- **Monorepo Restructuring (`modules/websites/` -> 5 Specialist Departments + `core/`)**:
  - Split the single `websites` monolith into **6 active Studio Team OS modules** (`core`, `architect`, `design`, `frontend`, `security`, `qa`) plus `3` remaining planned platform stubs (`devops-deploy`, `ai-agents`, `mobile`) — **`9` modules**, **`17` skills**, and **`5` bounded specialist subagents** (`mobrain-architect`, `mobrain-art-director`, `mobrain-frontend-eng`, `mobrain-sec-auditor`, `mobrain-reviewer`).
  - Replaced legacy `mo-web-*` skill identifiers with domain-scoped names: `mo-arch-init`, `mo-arch-backend`, `mo-research-pkg` (`architect`), `mo-design-system`, `mo-design-signature`, `mo-design-motion`, `mo-taste-add` (`design`), `mo-fe-ia-nav`, `mo-fe-dashboard`, `mo-fe-seo` (`frontend`), `mo-sec-shield` (`security`), `mo-review`, `mo-qa-audit` (`qa`), and `mo-brain`, `mo-grill`, `mo-ingest`, `mo-learn` (`core`).
  - Kept all **47 deterministic lint rules** (`F01–F12`, `R01–R22`, `P01–P13`) intact while updating `scripts/validate.mjs` (validates `agents/*.md` frontmatter + combined `AGENTS.md` context budget) and `scripts/sync.mjs` (prunes stale `mobrain-websites` Antigravity plugin on sync and exports department agents cleanly across Antigravity, Claude Code, Codex/Project, Cursor, and `dist/`).

### Added
- **Material Flask DNA (`Taste Vault 0G` + Signature Primitives `#20` & `#21`)**:
  - Distilled editorial & tactile craft from the *Material Flask* reference into `taste-vault.md` (`0G. Material Flask`), `signature-primitives-catalog.md` (`#20 TopographicMistCanvas`, `#21 RotatingWireframeCanvas` + spring-eased ground shadow product stage), and `scroll-scenes-and-microinteractions.md` (pinned dwell-cadence multi-chapter wipe transitions), stripped of smooth-scroll/blur/rAF-uncapped anti-patterns (`R10`, `R12`, `R20`, `R21`).
- **`mo-ingest` Knowledge & Reference Pipeline & Backend Architecture Skill**:
  - Added `core/skills/mo-ingest/SKILL.md` for absorbing technical articles, docs, URLs, and reference archives into MoBrain rules, primitives, or Taste Vault entries without context bloat.
  - Added `modules/architect/skills/mo-arch-backend/SKILL.md` (`references/data-and-api-contracts.md`) covering Drizzle schema conventions, Server Action / Route Handler contracts, cursor pagination, and indexing.
  - Added `docs/team-os.md` and `docs/departments-guide.md`; updated docs, CLI/sync tooling, and expanded test coverage (`23/23` tests passing).

## [1.16.0] - 2026-12-05

### Fixed & Added
- **Lenis + Next.js Multi-Page Route Scroll-to-Top Reset & `R22-LENIS-MISSING-ROUTE-SCROLL-RESET` (47 total rules, `22/22` tests)**:
  - Fixed soft App Router navigations retaining stale `Lenis` scroll coordinates after deep page scrolls or scroll-locked drawers: added `<Suspense fallback={null}><RouteScrollReset /></Suspense>` calling `lenis.scrollTo(0, { immediate: true, force: true })` + `lenis.resize()` + `window.scrollTo({ top: 0, left: 0, behavior: "instant" })` (preserving `#hash` target jumps) and resetting navbar scroll chrome on route changes.
  - Added **`R22-LENIS-MISSING-ROUTE-SCROLL-RESET`** in `scripts/mobrain-lint.mjs` (flags `new Lenis()` / `<ReactLenis>` mounts without `usePathname` + `scrollTo()` reset), updated `lenis-and-scroll-sync.md`, `mo-web-motion/SKILL.md`, `browser-audit-rubric.md`, `AGENTS.md`, `worker.md`, `mobrain-reviewer.md`, `clean-mobrain-site/components/SmoothScroll.tsx`, and added Test 22 (`22/22` passing).

## [1.15.0] - 2026-12-05

### Added
- **Award-Grade 3D Hero, Context-Aware Studio Cursor & `details.so` Split-Media Navbar (Zero-Paint `0.00` Scroll CLS)**:
  - Authored **`HeroVolumetricRays`** (zero-dependency React Bits `LightRays`/`Beams` evolution in raw WebGL1 with `try/catch` + `webglcontextlost` graceful fallback, `30fps` + DPR `0.55x` cap, `IntersectionObserver` + `visibilitychange` offscreen pause per `R20`, shifting warm `2400K` dusk ↔ crisp morning sunlight color temperature live).
  - Authored **`Tilted3DPlate`** (`preserve-3d` multi-Z architectural plaque driven by an auto-sleeping `rAF` tilt + pre-painted GPU `translate3d` glare sheen orb — 0 gradient re-rasterization, 0 React `setState`).
  - Authored **`ContextAwareCursor`** (auto-sleeping GPU `translate3d + scale` Studio Viewfinder transforming on hover into localized semantic badges `OPEN`/`افتح`, `VIEW`/`عرض`, `‹ DRAG ›`/`‹ اسحب ›`, `READ`/`اقرأ` with `0` width/height reflows and native RTL/LTR accuracy).
  - Upgraded bespoke navigation archetype **#11** in `navbar-craft-patterns.md` (`details.so` **Dynamic Architectural Capsule + Split-Media Floating Studio Card** featuring `2×2` dot-grid morph trigger + `M` hotkey, DOM-ref live scroll `%` ring, sibling-dimming Roman-numeral index, and live crossfading preview imagery) with **constant header dimensions (`0.00` scroll CLS)** across mobile and desktop.
  - Updated `mo-web-signature` (`19` primitives catalog + `living-hero-choreography.md` + `SKILL.md`), `taste-vault.md` (`0F`), `AGENTS.md`, `worker.md`, `mobrain-reviewer.md`, `docs/README.ar.md`, and `docs/websites-module.md`.

## [1.14.0] - 2026-12-04

### Fixed & Added
- **Zero-Paint Living Hero Architecture & `R21-PAINT-THRASH-EFFECTS` (46 total rules, `21/21` tests)**:
  - Diagnosed and eliminated real browser Living Hero lag caused by: (1) infinite `@property --beam-angle` `conic-gradient` CSS repaints (60–120 full layer paints/sec even while idle), (2) `<section onPointerMove>` mutating `--hx`/`--hy` over a viewport `radial-gradient` alongside spring transform parallax over 4 simultaneously stacked `100vw` `next/image` nodes, and (3) `>= 2` stacked `backdrop-blur-*` surfaces over the Hero backdrop.
  - Upgraded `mo-web-signature` (`living-hero-choreography.md`, `signature-primitives-catalog.md`, `SKILL.md`), `mo-web-motion` (`performance-motion-budget.md`), `worker.md`, `mobrain-reviewer.md`, `browser-audit-rubric.md`, and `modules/websites/rules/AGENTS.md`:
    - Living Heroes (`LH1`–`LH5`) now mount **1 active `<Image>`** inside `<AnimatePresence mode="sync">` GPU opacity crossfades with matte translucent surfaces and zero Hero `backdrop-blur-*` stacks.
    - `BorderBeam` now uses a zero-paint optical top hairline (`linear-gradient` static edge + `opacity` hover transition); `SpecularCard` moves ONE pre-painted GPU `translate3d` orb via `requestAnimationFrame` with `cancelAnimationFrame` unmount cleanup.
  - Added **`R21-PAINT-THRASH-EFFECTS`** to `scripts/mobrain-lint.mjs` (flags animated CSS `@property` gradient loops, `<section>`/`<main>` `onPointerMove` CSS-var mutations, and `>= 2` stacked `backdrop-blur-*` surfaces in Hero components) + updated `P12` and added Test 21 (`21/21` passing).

## [1.13.0] - 2026-12-04

### Changed & Added
- **Research-Backed Harness Refactor (`ETH Zurich + Vercel + Anthropic + Impeccable + Taste-Skill` Best Practices)**:
  - Cut combined always-on `AGENTS.md` footprint (`core` + `websites`) by ~40% down into an ultra-lean **Always / Ask First / Never** permission block + compressed Vercel-style pipe-delimited skill routing index (`~1,200` tokens total), curing the instruction accumulation trap.
  - Added calibrated numeric **Dials** (`DESIGN_VARIANCE=8 | HERO_ALIVE=8 | MOTION_INTENSITY=7 | VISUAL_DENSITY=4` on public sites vs `3 / 0 / 2 / 7` on `/admin`) and crisp **Steering Commands** (`bolder`, `overdrive`, `quieter`, `distill`, `polish`, `critique`) in `modules/websites/rules/AGENTS.md` and `mo-web-signature`.
  - Sharpened negative trigger boundaries (`Do NOT use for...`, strictly `<= 420` chars enforced by `validate.mjs`) across `mo-web-design`, `mo-web-signature`, `mo-web-motion`, `mo-web-ia-nav`, and `mo-web-dashboard`.
- **Living Hero Choreography Doctrine (`LH1`–`LH5`) & Lint Rule `P13-STATIC-HERO-STAGE` (45 total rules, `20/20` tests)**:
  - Authored `modules/websites/skills/mo-web-signature/references/living-hero-choreography.md`: bans static wallpaper Hero sections in favor of interactive scene switchers (`scaleX` auto-progress + hover/focus pause), `0`-rerender `--hx`/`--hy` atmospheric pointer light + spring depth, scroll-flattening perspective frames, or live Hero workbenches while preserving instant `priority` Scene 1 `LCP < 1.5s`.
  - Added **`P13-STATIC-HERO-STAGE`** in `scripts/mobrain-lint.mjs` + updated `mobrain-reviewer.md`, `worker.md`, `browser-audit-rubric.md`, and Tests 19–20 (`20/20` passing).

## [1.12.0] - 2026-12-04

### Added
- **Zero-Prompt Studio Signature Craft Engine (`mo-web-signature` -> Skill #15, 44 lint rules)**:
  - Made unmistakable, performance-hardened signature UI craft the **unconditional default** for EVERY public website built with MoBrain—even from minimal prompts (*"build me a website"*)—via updated `SessionStart` injection, `core/rules/AGENTS.md`, `modules/websites/rules/AGENTS.md` (Hard Floor #12), `worker.md`, `mobrain-reviewer.md`, `taste-vault.md` (`0E`), and `design-md-template.md`.
  - Authored **`mo-web-signature`** (`SKILL.md`, `signature-primitives-catalog.md`, `anti-template-section-choreography.md`): distills and 60fps-hardens 16 signature interactive primitives inspired by React Bits, Aceternity UI, Magic UI, Motion Primitives, Fancy Components, Skiper UI, and Linear (`BorderBeam`, `--mx/--my` `SpecularCard`, `ExpandingAccordionGallery`, `CompareScrubber`, `TracingSpineTimeline`, `StickyStackDeck`, `ScrollPerspectiveStage`, `EditorialHoverIndex`, `MorphingPillTabs`, `MorphingSharedCard`, `MediaBetweenHeadline` + Arabic-safe `KineticRotatingPhrase`, `MagneticSpecularButton`, `StickySplitNarrative`, `AsymmetricInteractiveBento`, `LiveInteractiveSandbox`, and DPR-capped + `IntersectionObserver`-culled `InteractiveDotField`), plus 6 Hero Silhouettes (`H1`–`H6`), 12 non-repeating section archetypes, and a 5-industry pairing matrix.
  - Added **`R20-UNOPTIMIZED-CANVAS-OR-WEBGL`** (catches animated `<canvas>`/WebGL loops missing `Math.min(dpr, 1.5)` or `IntersectionObserver`/`visibilitychange` pause) and **`P12-MISSING-SIGNATURE-INTERACTIVE-CRAFT`** (flags static multi-section public sites with `< 2` signature interaction techniques) + Automated Tests 17 & 18 (`18/18` passing).

## [1.11.0] - 2026-12-03

### Added
- **Optical Control Parity, CSS Subgrid Divider Alignment, Low-Alpha Hairline Hover Borders, & `P11` Clip-Path Descender Guard (42 lint rules)**:
  - Fixed persistent `clipPath: "inset(0 0 0% 0)"` slicing tall serif descenders (`g`/`y`/`p`) and shaving rounded card borders/shadows: added **`P11-PERSISTENT-CLIPPATH-CROP`** to `scripts/mobrain-lint.mjs`, updated `clean-mobrain-site/components/MotionReveal.tsx`, `mo-web-motion/SKILL.md`, `scroll-scenes-and-microinteractions.md`, and `arabic-rtl-typography.md` to favor clean `opacity + y` transforms (`clipPath: "none"` on completion).
  - Codified **Adjacent Control Height Parity** (`0px` height difference across navbar pills, hero CTAs, and active/inactive filter chips), **CSS `subgrid` Horizontal Divider Alignment** (`md:grid-rows-[auto_auto]` + `md:row-span-2 md:grid-rows-subgrid` + `h-full` reveal wrappers for `<= 1px` `border-t` alignment), **Low-Alpha Optical Hairline Hover Borders** (banning harsh opaque accent borders on neutral light pills/cards), and **Calligraphic Serif Descender Headroom** (`ltr:leading-[1.15+]`) in `design-directions.md`, `browser-audit-rubric.md`, `AGENTS.md`, `worker.md`, and `docs/lint-rules.md`.
  - Documented Next.js 16.4+ `cacheComponents: true` pattern (`"use cache"` around `DOMPurify.sanitize()` and `<Suspense>` around `usePathname()`/`params`) in `mo-web-security` and `mo-web-init`.
  - Added Test 16 (`16/16` passing).

## [1.10.0] - 2026-12-03

### Added
- **Full-Width Docked Scroll-Progress Hairline & 200ms Hover Transition Hygiene (`P10` -> 41 lint rules)**:
  - Fixed sticky/fixed navbar scroll-progress hairlines getting trapped inside `max-w-7xl` containers by mandating mounting the `scaleX` progress bar directly under `<header>` (`absolute inset-x-0 -bottom-px`) in `navbar-craft-patterns.md` and `AGENTS.md`.
  - Added **`P10-HOVER-TRANSITION-HYGIENE`** to `scripts/mobrain-lint.mjs`: catches interactive `<button>`, `<a>`, and `<Link>` tags with visual `hover:` states lacking `transition-*` (`0ms` abrupt snap) OR using sluggish `duration-500+` (`>=500ms`) hover durations, standardizing interactive hover transitions at **`duration-200 ease-out`** (`200–250ms` max on cards, preserving `550ms`/`240ms` for drawers/sheets).
  - Updated `mo-web-motion`, `scroll-scenes-and-microinteractions.md`, `navbar-craft-patterns.md`, `browser-audit-rubric.md`, `worker.md`, `AGENTS.md`, `docs/lint-rules.md`, and Test 15 (`15/15` passing).

## [1.9.0] - 2026-12-03

### Added
- **Arabic Vertical Line-Height & Tracking Guard (`R19-ARABIC-TIGHT-TYPOGRAPHY` -> 40 lint rules)**:
  - Fixed colliding multi-line Arabic display headings (where tight Latin line heights like `leading-[1.16]` / `leading-tight` caused Arabic descenders to overlap shadda/hamza diacritics below).
  - Added `R19-ARABIC-TIGHT-TYPOGRAPHY` to `scripts/mobrain-lint.mjs`: blocks unprefixed tight line heights (`leading-none`, `leading-tight`, `leading-[1.0..1.29]`) on headings and unprefixed negative letter-spacing (`tracking-tight*`, `tracking-[-...]`) in RTL/Arabic code unless explicitly scoped to `ltr:` (enforcing `leading-[1.36–1.45]` for Arabic + optional `ltr:leading-[1.08] ltr:tracking-[-0.03em]` for Latin).
  - Updated `arabic-rtl-typography.md`, `browser-audit-rubric.md`, `AGENTS.md`, `worker.md`, `mobrain-reviewer.md`, and Test 14 (`14/14` passing).

## [1.8.0] - 2026-12-03

### Added
- **Bilingual Icon Direction & Client `<html dir>` Sync Guarantees (`R17` + `R18` -> 39 lint rules)**:
  - Fixed a classic Next.js `[locale]` bilingual RTL/LTR bug where root `app/layout.tsx` left `<html dir="rtl">` stale during soft client-side `<Link>` transitions to `/en`, causing Tailwind v4 `[dir="rtl"] *` selectors to flip English arrows backwards (`←`).
  - Added `R17-RTL-DIRECTIONAL-ICON`: verifies directional Phosphor icons (`ArrowRight`, `ArrowLeft`, `CaretRight`, `SignIn`, etc.) mirror with `rtl:rotate-180` while symmetrical icons (`Check`, `Clock`, `Plus`, etc.) are NEVER wrongly rotated.
  - Added `R18-STALE-HTML-DIR-SYNC`: enforces client-side `document.documentElement.dir` synchronization whenever a `[locale]` / `[lang]` Next.js app sets `dir=` on root `<html>`.
  - Updated `arabic-rtl-typography.md`, `navbar-craft-patterns.md`, `browser-audit-rubric.md` (mandatory live language-toggle click test), `AGENTS.md`, `worker.md`, and `mobrain-reviewer.md`.

## [1.7.0] - 2026-12-03

### Added
- **10 Signature Menu & Navigation Archetypes (`mo-web-ia-nav`)**:
  - Upgraded `navbar-craft-patterns.md` and `SKILL.md` with 10 distinct domain-mapped architectures (*Floating-to-Sticky Morph*, *Dynamic-Island Top Morph Pill*, *Top Capsule-to-Floating Media Card*, *Two-Stage Progressive Bento Morph*, *Staggered Multi-Band Color Curtain*, *Matte Obsidian Side Drawer*, *Bottom Floating Morph Dock*, *Detached Floating Serif Card + Sibling Dimming*, *Angled Diagonal Fullscreen Curtain + Hover Portrait*, and *Physical Canvas Displacement*: `Push-Down` / `Page-Drop`).
  - Enforced asymmetric open/close sheet durations (`550–600ms` `[0.32, 0.72, 0, 1]` open vs. `220–260ms` close) and Arabic RTL-safe kinetic word/line masks (no character splitting on cursive links).
- **Tactile Micro-Craft & Optical Surface Principles (`mo-web-design`, `mo-web-motion`)**:
  - Added optical dark-mode font-weight compensation (`-40..50` units to avoid halation), hairline-ring shadows (`1px` crisp edge instead of muddy drop shadows), warm-hue neutral palettes, nested pill-in-pill utility capsules, and editorial setpieces (curved orbital rings, sticky-left / vertical hairline-stepper onboarding, masked testimonial logo switchers, giant hairline ghost footer wordmarks).
  - Added `scale(0.97)` tactile press feedback, zero-jitter dual-label segmented tabs, choreographed hero entry staggers, sibling-dimming focus hovers (`opacity-35`), and Taste Vault benchmark `0D`.

## [1.6.0] - 2026-12-03

### Added
- **Full-Viewport Hero (`100svh`) & Zero Default-Font Enforcement (`mo-learn` owner gates)**:
  - Upgraded **Minimum Studio Floor Benchmark** (`taste-vault.md` `0C`), `AGENTS.md`, `mo-web-design`, `mo-web-audit`, `mobrain-reviewer.md`, and `worker.md` to enforce `min-h-[100svh]` full-viewport Hero + docked proof bars (zero next-section bleed at `1440×900` & `1920×1080`) and ban default/starter fonts (`Geist`, `Inter`, `Roboto`, `Open Sans`, `Arial`, `Tahoma`, `system-ui`).
  - Enforced paired **Display + Body** typography across both languages (`Alexandria` + `Readex Pro` AR, `Bricolage Grotesque` + `Outfit` EN, or intentional `DESIGN.md` pairs in `arabic-rtl-typography.md`).
- **Mechanical Linter Expanded to 37 Rules (`scripts/mobrain-lint.mjs`)**:
  - Extended `R09-UNTOUCHED-INTER-FONT` to block `Geist`, `Geist_Mono`, `Roboto`, `Open_Sans`, `Inter`-only, and zero-`next/font` root layouts (`Exit 1` under `--strict`).
  - Added `P08-HERO-NOT-FULL-VIEWPORT` checking public homepages and hero components for full-viewport height classes (`min-h-[100svh]`, `min-h-screen`, etc.).
  - Added `P09-MISSING-DISPLAY-BODY-FONT-PAIRING` requiring `>= 2` bespoke non-starter Display + Body fonts in root `layout.tsx`.

## [1.5.0] - 2026-12-03

### Added
- **Visual Gravity, Third-Order AI-Slop Ban & Reference-Beating Engine (`mo-web-design`, `mo-web-init`, `mo-web-motion`, `mo-web-audit`)**:
  - Added **Third-Order AI-Slop** catalog (`ai-slop-catalog.md`) explicitly rejecting sterile text/border wireframes, box-inside-box hero clutter (`> 2` nesting levels), timid desktop `H2` headings (`< 38px`), and empty `public/` asset folders.
  - Added **Visual Gravity & Hero Density Contract** (`design-directions.md`): `H1` `52–76px` (`4–9` punchy words), `H2` `38–56px`, `>= 40%` visual breathing room, and mandatory studio artwork/renders (`public/images/`).
  - Added **Reference-Beating Protocol**: inspect & screenshot any user-supplied URL at `1440×900` + `390×844` first and beat its lighting, scale, navbar morphing, and centerpiece quality.
  - Restructured `mo-web-init` into **Two-Phase Build Discipline** (Hero + Navbar visual sign-off before scaffolding 20+ backend/admin pages).
- **2 New Mechanical Lint Rules (`scripts/mobrain-lint.mjs` -> 35 rules total)**:
  - `P06-NO-BESPOKE-VISUAL-ASSETS`: catches Next.js projects shipping only starter SVGs (`next.svg`, `vercel.svg`, etc.) with zero bespoke artwork or external imagery.
  - `P07-MOTION-INSTALLED-BUT-STATIC`: catches projects installing `motion` / `gsap` without real `whileInView` / `useScroll` / `ScrollTrigger` choreography.

## [1.4.0] - 2026-12-03

### Added
- **Universal Multi-Agent Sync & `mobrain install` Flags (`scripts/sync.mjs`, `bin/mobrain.mjs`)**:
  - `--claude` (`--target claude`): installs `.claude/skills/`, `.claude/agents/`, `CLAUDE.md`, `.claude/hooks/`, `.claude/scripts/mobrain-lint.mjs`, and idempotently registers the `PreToolUse` `Bash` guard inside `.claude/settings.json`.
  - `--cursor` (`--target cursor`): generates `.cursor/rules/mobrain-*.mdc` (`alwaysApply: true`) plus `.agents/skills/`, linter, and `AGENTS.md`.
  - `--codex` (`--target codex`): installs universal `.agents/skills/`, `AGENTS.md`, and `.agents/scripts/mobrain-lint.mjs`.
  - `--antigravity` (`--target antigravity`): installs modular plugins into `~/.gemini/config/plugins/`.
  - Default `mobrain install` (no flags) now installs universal project rules/skills rather than assuming Antigravity.
- **Dual-Protocol Install Gate (`core/hooks/scripts/research-install-gate.mjs`)**: Supports both **Claude Code** (`tool_input.command` + `hookSpecificOutput.permissionDecision`) and **Antigravity** (`toolCall.args.CommandLine` + `{ decision }`) `PreToolUse` contracts, also bundled into `dist/claude-plugin/hooks/`.

### Changed
- **100% Agent-Agnostic Skills, Reviewer & Docs**: Replaced `~/.gemini/config/plugins/...` paths inside `mo-web-init`, `mo-web-audit`, `mo-review`, `mobrain-reviewer.md`, and `session-start.mjs` with `npx mobrain lint ... --strict` (plus `.agents/scripts/mobrain-lint.mjs`), broadened browser tool wording, and rewrote `README.md` and `docs/README.ar.md` with an equal compatibility matrix across Claude Code, Cursor, Codex, `skills.sh`, and Antigravity.

## [1.3.0] - 2026-12-03

### Added
- **Ergonomic `mobrain install` CLI Command (`bin/mobrain.mjs`)**: Supports one-command Antigravity plugin installation (`mobrain install` / `npx mobrain install`) and project-local setup (`mobrain install --project` defaulting `--dest` to current directory, plus `--modules`, `--dry-run`, `--json`).
- **Public npm & `skills.sh` Distribution Readiness**:
  - Removed `"private": true`, added `"publishConfig": { "access": "public" }`, and included `docs/` in `package.json` `"files"` so unpacked npm tarballs pass `mobrain validate` and `mobrain doctor` standalone.
  - Verified live compatibility with `skills add` (all 14 Core + Websites skills discovered cleanly) and opened public GitHub Release `v1.3.0`.
- **Tarball & CLI Regression Tests (`tests/run-tests.mjs`)**: Added unpacked npm tarball end-to-end verification and `mobrain install` coverage.

## [1.2.1] - 2026-12-03

### Fixed
- **Linter Real-World Edge Cases (`scripts/mobrain-lint.mjs`)**:
  - Exempted vendor-generated `components/ui/*` primitives from `R06`, `R13`, and `P03` false positives while keeping all Floor checks (`F01`–`F12`, including `F04` `lucide-react`) strictly enforced.
  - Stopped flagging symmetric centering utilities (`left-1/2`, `right-1/2`, `left-[50%]`) under `R06-RTL-PHYSICAL-CLASSES`.
  - Fixed `R16-CLIENT-PAGE-BLOAT` so `app/admin/page.tsx` is properly treated as admin rather than a public page.
  - Updated `F05-SEO-MISSING-ESSENTIALS` to recognize bilingual `app/[locale]/layout.*` and `app/[lang]/layout.*` metadata exports.
  - Recognized `createProtectedAction` in `F12` and excluded pure navbar `import { useLenis } from "lenis/react"` drawer-pause hooks from `P04`.
- **Website Flow & Skill Consistency**:
  - Updated `mo-web-init` and `mo-web-dashboard` from invalid `--icon-library phosphor` CLI syntax to `shadcn@latest init -t next -d --rtl --yes` + `"iconLibrary": "phosphor"` / `shadcn@latest migrate icons`.
  - Replaced unresolvable `npx mobrain` invocations in skills, reviewer agent, and `session-start.mjs` with the bundled `~/.gemini/config/plugins/.../scripts/mobrain-lint.mjs` path (and optional linked `mobrain` CLI).
  - Updated `datatable-pattern.md` to enforce `requireAdmin(["admin"])` + narrow DTO column selection, aligned `mo-web-security` to `runProtectedAction()`, fixed duplicate numbering in `mo-web-audit`, and brought `worker.md` up to date with `mo-web-motion` & `mo-web-security` Floors.
- **Approved Stack Additions (`config/approved-stack.json`)**: Whitelisted `next-themes`, `date-fns`, and `jose` so MoBrain's own recommended alternatives pass `research-install-gate.mjs`.

## [1.2.0] - 2026-12-03

### Added
- **New `mo-web-security` Skill + 3 Security Reference Playbooks**:
  - `dal-auth-server-actions.md`: `import "server-only"` Data Access Layer (`dal/`), narrow DTO projections, and `runProtectedAction()` enforcing Auth + RBAC + Anti-IDOR + Zod inside every Server Action (defense beyond `middleware.ts` / `CVE-2025-29927`).
  - `headers-csp-uploads-ratelimit.md`: Hardened `next.config.ts` headers + CSP, magic-byte upload verification (blocking raw `.svg` uploads), `isSafeRelativePath()` open-redirect prevention, and rate limiting.
  - `owasp-nextjs-checklist.md`: Production sign-off security checklist.
- **12 New Mechanical Lint Rules (`scripts/mobrain-lint.mjs` -> 33 rules total)**:
  - **6 Security Floor Rules (`F07`–`F12`, Exit `2`)**: `F07-NO-HARDCODED-SECRETS`, `F08-NO-PUBLIC-ENV-SECRETS`, `F09-NO-UNSAFE-EVAL`, `F10-UNSAFE-DANGEROUS-HTML`, `F11-RAW-SQL-INTERPOLATION`, `F12-SERVER-ACTION-NO-AUTH-OR-ZOD`.
  - **5 Zero-Lag Performance Reflex Rules (`R12`–`R16`)**: `R12-ANIMATE-BLUR-FILTER`, `R13-TRANSITION-ALL-SLOP`, `R14-RAF-OR-LENIS-NO-CLEANUP`, `R15-STATE-IN-HIGH-FREQ-LISTENER`, `R16-CLIENT-PAGE-BLOAT`.
  - **1 Motion Bundle Finish Check (`P05`)**: `P05-FULL-MOTION-IMPORT` (encouraging `<LazyMotion features={domAnimation} strict>` + `m.*`).
- **Approved Stack Security Updates**: Approved `server-only` and `isomorphic-dompurify`; blocked `crypto-js` and `jsonwebtoken` with modern alternatives.

### Improved
- **Zero-Lag Motion & Resilience**: Enforced Server Component `page.tsx` purity, `<LazyMotion>` (~4.6 KB), `next/dynamic` WebGL splitting, `error.tsx`/`global-error.tsx`/`not-found.tsx`/`api/health`, and Lighthouse + Chrome DevTools Performance Trace + live security header/auth gates in `mo-web-audit`.

## [1.1.0] - 2026-12-03

### Added
- **New `mo-web-motion` Skill + 4 Reference Playbooks**:
  - `lenis-and-scroll-sync.md`: Production Lenis v1.3+ provider, single-RAF GSAP ScrollTrigger sync, `html { scroll-behavior: auto; }`, drawer/modal pause, and `/admin` isolation.
  - `splash-and-hero-choreography.md`: Zero-Veil Instant LCP vs. Session-Gated 10-column shutter splash (`<= 1.4s`), spring mouse parallax + scroll zoom, `mix-blend-mode: hue` artwork tinting, and low-power interactive WebGL1 GLSL shaders (`24/30fps` cap + `IntersectionObserver`).
  - `scroll-scenes-and-microinteractions.md`: Emil Kowalski easing/duration tokens, Arabic-safe `clip-path` masked line reveals, pinned horizontal scroll tracks, zero-rerender floating progress HUDs, physics `MagneticButton`s, and CSS grid accordions.
  - `performance-motion-budget.md`: Core Web Vitals budget (`LCP < 1.5s`, `CLS < 0.05`, `INP < 100ms`, `60fps`) and mobile downgrade rules.
- **Taste Vault Benchmarks**: Added live-inspected DNA breakdowns for `moataseem.com` and `p-perfect.moataseem.com`, plus the *Swiss Architectural Editorial* direction & Motion Profile pairing table.
- **3 New Mechanical Motion Lint Rules (`scripts/mobrain-lint.mjs` -> 21 rules total)**:
  - `R10-LENIS-SMOOTH-SCROLL-CONFLICT`, `R11-LAYOUT-THRASH-ANIMATION`, and `P04-ANIMATION-MISSING-REDUCED-MOTION`.
- **Approved Stack Motion Updates**: Approved `lenis`, `gsap`, `@gsap/react`, `motion`, `framer-motion`; blocked deprecated `@studio-freight/lenis`, `@studio-freight/react-lenis`, and `aos`.

### Improved
- **Arabic Display Craft**: Added `paint-order: stroke fill` for outlined Arabic headings, global Arabic `letter-spacing: 0` reset, and BiDi isolation.
- **Zero-Bug Navbar & Browser Audit**: Enforced GPU-only drawer transitions, mutually exclusive & viewport-clamped (`390px`) popovers, and Playwright-style `range.getClientRects()` text-clipping checks.

## [1.0.0] - 2026-12-03

### Added
- **Unified Monorepo & CLI (`bin/mobrain.mjs`)**: Zero-dependency Node.js (>=22) CLI supporting `sync`, `lint`, `validate`, and `doctor`, plus multi-agent export targets (`antigravity`, `project`, `portable`).
- **Core Module (`core/` -> `mobrain-core`)**:
  - Lean always-on rules (`core/rules/AGENTS.md`) with citation discipline and subagent propagation (`worker.md`).
  - `SessionStart` and `PreToolUse` (`research-install-gate.mjs`) lifecycle hooks backed by `config/approved-stack.json`.
  - Fresh-context two-axis reviewer agent (`mobrain-reviewer.md`).
  - 5 core skills: `mo-brain`, `mo-grill`, `mo-research-pkg`, `mo-review`, `mo-learn`.
- **Websites Module (`modules/websites/` -> `mobrain-websites`)**:
  - 7 specialized skills (`mo-web-init`, `mo-web-design`, `mo-web-ia-nav`, `mo-web-dashboard`, `mo-web-seo`, `mo-web-audit`, `mo-taste-add`) with deep `references/` covering Next.js recommended defaults, Drizzle + Better Auth, First & Second-Order Anti-AI-Slop, AR/EN RTL-first logical CSS & typography, Phosphor Icons, Multi-page IA & bespoke zero-bug Navbars, Dashboard UX laws (`shadcn/ui` Custom Tokens, TanStack Table, `nuqs`, Modals/Sheets, `Sonner`, `AlertDialog`), Technical SEO + `/admin/seo` GSC & Redirects, and Taste Vault.
- **Mechanical Linter (`scripts/mobrain-lint.mjs`)**: 18 deterministic checks across `Floor` (`F01`–`F06`), `Reflex` (`R01`–`R09`), and `Finish` (`P01`–`P03`) tiers.
- **Planned Module Scaffolds**: `backend-apis`, `devops-deploy`, `security-testing`, `ai-agents`, `mobile`.
- **Documentation, Tests & CI**: Comprehensive English & Arabic docs (`docs/`), fixture-backed test suite (`tests/run-tests.mjs`), MIT `LICENSE`, `CONTRIBUTING.md`, and `.github/workflows/ci.yml`.
