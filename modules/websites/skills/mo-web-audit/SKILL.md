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
- **Exit 2 (Floor violations)**: Fix ALL `F01–F06` unconditionally (emojis, `window.alert/confirm/prompt`, `Sparkles`, `lucide-react`, missing `sitemap.ts`/`robots.ts`/`metadata`, multiple `<h1>`).
- **Exit 1 (Reflex violations)**: Fix every `R01–R11` (AI tells, RTL classes, Dashboard UX, Lenis/CSS scroll conflict, layout-thrashing animations) or record a specific architectural reason via `// mobrain-ignore: <ID> <reason>`.
- Also run `pnpm typecheck` (or `npx tsc --noEmit`) and `pnpm build`.

## Layer 2: Live Browser Visual & Functional Audit

Use the `browser` subagent (or Chrome DevTools MCP) against the running dev/production server (`http://localhost:3000`), following [browser-audit-rubric.md](./references/browser-audit-rubric.md):
1. Check **4 widths**: `390px` (mobile), `768px` (tablet), `1280px`/`1440px` (desktop), `1920px` (wide), PLUS **RTL mode (`dir="rtl"`)** and **`prefers-reduced-motion: reduce`**.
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
