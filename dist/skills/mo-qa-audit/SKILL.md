---
name: mo-qa-audit
description: User-invoked 3-layer pre-delivery QA audit. Combines deterministic 52-rule mobrain-lint checks, live Chrome browser inspection across 4 viewports + RTL + route scroll reset, and fresh-context adversarial review.
---

# MoBrain Pre-Delivery QA Audit (`mo-qa-audit`)

Run this 3-layer gate before declaring any Next.js website or CMS Dashboard finished.

## Layer 1: Deterministic Static Scanner (`mobrain-lint.mjs`)

Run the zero-dependency scanner first:
```bash
npx mobrain lint <project-dir> --strict
# Or using a project-local / synced copy:
# node .agents/scripts/mobrain-lint.mjs <project-dir> --strict
```
- **Exit 2 (Floor violations)**: Fix ALL `F01–F15` unconditionally (UI emojis, `window.alert/confirm/prompt`, `Sparkles`, `lucide-react`, missing `sitemap.ts`/`robots.ts`/`metadata`, multiple `<h1>`, hardcoded secrets, `NEXT_PUBLIC_*` secrets, `eval`/`innerHTML`, unsanitized `dangerouslySetInnerHTML`, `sql.raw`, unguarded Server Actions, unprotected mutating API routes `F13`, open redirects `F14`, unguarded `dal/` modules `F15`).
- **Exit 1 (Reflex & Finish violations)**: Fix every `R01–R24` and `P01–P13` (AI tells including Arabic clichés, RTL classes/icons/dir sync `R06/R17–R19`, Dashboard UX `R07–R08`, Lenis route reset `R22`, `/admin` or PII analytics `R23`, bare user SELECT `R24`, layout/blur/paint-thrash `R11–R15/R20–R21`, `transition-all`, `"use client"` on public pages `R16`, `LazyMotion` `P05`, bespoke assets `P06`, motion craft `P07–P13`) or record a justified reason via `// mobrain-ignore: <ID> <reason>`.
- Also run `pnpm typecheck` (or `npx tsc --noEmit`), `pnpm build`, and `pnpm audit --prod`.

## Layer 2: Live Browser, Visual Gravity, Performance Trace & Security Audit

Use Chrome DevTools MCP, Playwright, or your agent's live browser tool against the running dev/production server (`http://localhost:3000`), following [browser-audit-rubric.md](./references/browser-audit-rubric.md):
1. Check **4 widths**: `390px` (mobile), `768px` (tablet), `1280px`/`1440px` (desktop), `1920px` (wide), PLUS **RTL mode (`dir="rtl"`)** and **`prefers-reduced-motion: reduce`**.
2. Enforce **Visual Gravity & Reference-Beating Gate**: Verify custom visual centerpiece imagery in `public/images/` (`naturalWidth > 0`), desktop `H1 >= 52px` & `H2 >= 38px`, `>= 40%` hero breathing room (zero box-inside-box micro-text clutter), active scroll choreography, and side-by-side superiority over any reference URL given by the user.
3. Run **Lighthouse + Chrome DevTools Performance Trace**: verify `LCP < 1.5s`, `CLS < 0.05`, `INP < 100ms`, zero scroll Long Tasks `> 50ms`, and target Lighthouse scores `>= 90` (`95+` ideal).
4. Verify **Live Security Boundaries**: confirm security headers (`nosniff`, `X-Frame-Options`/CSP, no `x-powered-by`), `/admin` blocks unauthenticated access, and unauthenticated `POST` to protected APIs returns `401`/`403`.
5. Verify **Public Site, Motion & Scroll**:
   - Hero Silhouette Test, text-clipping (`range.getClientRects()`), and splash/LCP performance (`<= 1.6s` session-gated or zero-veil)
   - Smooth Lenis scroll + pinned scenes (no overlapping zoom handoffs) + WebGL/parallax mobile downgrades
   - Multi-page navigation (zero 404s), popover viewport clamping at `390px`, mobile drawer scroll-lock & auto-dismiss
   - Rendered `<head>` SEO (`<title>`, `<meta name="description">`, `canonical`, `application/ld+json`, `/sitemap.xml`, `/robots.txt`)
6. Verify **Admin Dashboard (`/admin`)**:
   - Sidebar navigation to independent routes (no pages crammed into tabs)
   - Click `+ New` and row `View` / `Edit` icons -> confirm Modals/Sheets open & submit cleanly
   - Click `Delete` -> confirm `AlertDialog` opens (zero native browser dialogs)
   - Confirm DataTable pagination updates URL params and reloads server data
   - Confirm `Sonner` toast renders cleanly in LTR and RTL with zero console errors.

## Layer 3: Fresh-Context Reviewer & Report

Run `mo-review` (`mobrain-reviewer`) over the git diff, `PRODUCT.md`, `DESIGN.md`, and browser audit observations. Deliver a concise P0/P1/P2 report and final `PASS` / `FAIL` verdict.
