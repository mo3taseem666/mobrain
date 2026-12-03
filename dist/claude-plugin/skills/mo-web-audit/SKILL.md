---
name: mo-web-audit
description: User-invoked 3-layer pre-delivery audit for MoBrain websites and dashboards. Combines deterministic mobrain-lint checks, live Chrome browser inspection across 4 viewports + RTL, and fresh-context adversarial review.
---

# MoBrain Pre-Delivery Website Audit (`mo-web-audit`)

Run this 3-layer gate before declaring any Next.js website or CMS Dashboard finished.

## Layer 1: Deterministic Static Scanner (`mobrain-lint.mjs`)

Run the zero-dependency scanner first:
```bash
npx mobrain lint <project-dir> --strict
# Or using the bundled script in the synced plugin / <mobrain-repo>:
# node <mobrain-repo>/scripts/mobrain-lint.mjs <project-dir> --strict
```
- **Exit 2 (Floor violations)**: Fix ALL `F01–F12` unconditionally (UI emojis, `window.alert/confirm/prompt`, `Sparkles`, `lucide-react`, missing `sitemap.ts`/`robots.ts`/`metadata`, multiple `<h1>`, hardcoded secrets, `NEXT_PUBLIC_*` secrets, `eval`/`innerHTML`, unsanitized `dangerouslySetInnerHTML`, `sql.raw`, unguarded Server Actions).
- **Exit 1 (Reflex violations)**: Fix every `R01–R16` (AI tells, RTL classes, Dashboard UX, Lenis/CSS scroll conflict, layout/blur animations, `transition-all`, uncleaned `rAF`/Lenis, `setState` in `mousemove`, `"use client"` on public pages) or record a specific architectural reason via `// mobrain-ignore: <ID> <reason>`.
- Also run `pnpm typecheck` (or `npx tsc --noEmit`), `pnpm build`, and `pnpm audit --prod`.

## Layer 2: Live Browser, Performance Trace & Security Audit

Use the `browser` subagent (or Chrome DevTools MCP) against the running dev/production server (`http://localhost:3000`), following [browser-audit-rubric.md](./references/browser-audit-rubric.md):
1. Check **4 widths**: `390px` (mobile), `768px` (tablet), `1280px`/`1440px` (desktop), `1920px` (wide), PLUS **RTL mode (`dir="rtl"`)** and **`prefers-reduced-motion: reduce`**.
2. Run **Lighthouse + Chrome DevTools Performance Trace**: verify `LCP < 1.5s`, `CLS < 0.05`, `INP < 100ms`, zero scroll Long Tasks `> 50ms`, and target Lighthouse scores `>= 90` (`95+` ideal).
3. Verify **Live Security Boundaries**: confirm security headers (`nosniff`, `X-Frame-Options`/CSP, no `x-powered-by`), `/admin` blocks unauthenticated access, and unauthenticated `POST` to protected APIs returns `401`/`403`.
2. Verify **Public Site, Motion & Scroll**:
   - Hero Silhouette Test, text-clipping (`range.getClientRects()`), and splash/LCP performance (`<= 1.6s` session-gated or zero-veil)
   - Smooth Lenis scroll + pinned scenes (no overlapping zoom handoffs) + WebGL/parallax mobile downgrades
   - Multi-page navigation (zero 404s), popover viewport clamping at `390px`, mobile drawer scroll-lock & auto-dismiss
   - Rendered `<head>` SEO (`<title>`, `<meta name="description">`, `canonical`, `application/ld+json`, `/sitemap.xml`, `/robots.txt`)
3. Verify **Admin Dashboard (`/admin`)**:
   - Sidebar navigation to independent routes (no pages crammed into tabs)
   - Click `+ New` and row `View` / `Edit` icons -> confirm Modals/Sheets open & submit cleanly
   - Click `Delete` -> confirm `AlertDialog` opens (zero native browser dialogs)
   - Confirm DataTable pagination updates URL params and reloads server data
   - Confirm `Sonner` toast renders cleanly in LTR and RTL with zero console errors.

## Layer 3: Fresh-Context Reviewer & Report

Run `mo-review` (`mobrain-reviewer`) over the git diff, `PRODUCT.md`, `DESIGN.md`, and browser audit observations. Deliver a concise P0/P1/P2 report and final `PASS` / `FAIL` verdict.
