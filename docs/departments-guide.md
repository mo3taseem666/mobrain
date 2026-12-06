# Active Departments Guide (`v2.0.0`)

A compact map of what each of the 5 domain engineering departments enforces alongside `mobrain-core`.

---

## 1. Architect (`modules/architect/`)
- **`mo-research-pkg`**: Evaluates 2–3 maintained npm candidates (React 19 / Next.js App Router fit, bundle weight, license, RTL support) before unlocking `MOBRAIN_RESEARCHED=1`.
- **`mo-arch-init`**: Next.js `create-next-app@latest --yes`, `(site)/` vs `(admin)/admin/` separation, Two-Phase Hero-First workflow, and reading local versioned docs (`node_modules/next/dist/docs/`).
- **`mo-arch-backend`**: Drizzle PostgreSQL schemas, indexed foreign keys, `import "server-only"` `dal/` with narrow column DTOs, parameterized queries (`F11`), and typed `ActionResult` Server Actions (`F12`).

## 2. Design (`modules/design/`)
- **`mo-design-system`**: Anti-AI-Slop public craft (banning `R01–R05`, starter fonts `R09`), bespoke AR+EN Display+Body `next/font` pairings (`P09`), airy Arabic rhythm (`leading-[1.36–1.45]`), and Taste Vault **`0A–0G`** (including `0G. Material Flask`).
- **`mo-design-signature`**: Zero-prompt default `DESIGN_VARIANCE=8 | HERO_ALIVE=8 | MOTION_INTENSITY=7 | VISUAL_DENSITY=4` — `>= 5` distinct sections + `>= 3` primitives from our **21-primitive 60fps catalog** (`HeroVolumetricRays`, `TopographicMistCanvas`, `Tilted3DPlate`, `RotatingWireframeCanvas`, `ContextAwareCursor`, etc.).
- **`mo-design-motion`**: `Lenis` + `GSAP` + `<LazyMotion>` (`R10–R16`, `R20–R22`, `P10–P11`), pinned dwell-cadence `clip-path` media wipes, and zero-paint Hero discipline.
- **`mo-taste-add`**: Captures URLs, screenshots, or `.zip` references cleanly into `taste-vault.md`.

## 3. Frontend (`modules/frontend/`)
- **`mo-fe-ia-nav`**: Multi-page sites by default + **11 bespoke menu archetypes** (including `details.so` Dynamic Capsule + Split-Media Deck with `0.00` scroll CLS & `<header>`-mounted scroll hairline), `pathname` auto-close, `Escape`, focus traps, and `Lenis` `<RouteScrollReset />` (`R22`).
- **`mo-fe-dashboard`**: Calibrated `3/0/2/7` Admin density, dedicated sidebar routes, `Dialog`/`Sheet` CRUD (`R07`), TanStack DataTable + `nuqs` (`R08`), `Sonner` + `AlertDialog` (`F02`).
- **`mo-fe-seo`**: `metadataBase`, `generateMetadata()`, dynamic `sitemap.ts`/`robots.ts`, `hreflang`, XSS-safe JSON-LD, `/admin/seo` GSC/GA4/GTM + SERP Preview + `/admin/seo/redirects`.

## 4. Security (`modules/security/`)
- **`mo-sec-shield`**: Auth/RBAC/Anti-IDOR + Zod inside every Server Action & Route Handler (`F12`, never middleware-only `CVE-2025-29927`), `isomorphic-dompurify` (`"use cache"`, `F10`), CSP headers, magic-byte file upload checks, rate limits, and `isSafeRelativePath()` redirects.

## 5. QA (`modules/qa/`)
- **`mo-qa-audit` & `mo-review`**: 47-rule deterministic scanner (`npx mobrain lint . --strict`), real Chrome 4-viewport + RTL + live AR↔EN click + multi-page scroll reset (`R22`) + Performance Trace checks, and fresh-context adversarial review (`mobrain-reviewer`).
