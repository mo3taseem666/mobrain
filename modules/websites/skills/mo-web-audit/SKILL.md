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
- **Exit 1 (Reflex violations)**: Fix every `R01–R09` or record a specific architectural reason via `// mobrain-ignore: <ID> <reason>`.
- Also run `pnpm typecheck` (or `npx tsc --noEmit`) and `pnpm build`.

## Layer 2: Live Browser Visual & Functional Audit

Use the `browser` subagent (or Chrome DevTools MCP) against the running dev/production server (`http://localhost:3000`), following [browser-audit-rubric.md](./references/browser-audit-rubric.md):
1. Check **4 widths**: `375px` (mobile), `768px` (tablet), `1280px` (laptop), `1440px` (desktop), PLUS **RTL mode (`dir="rtl"`)** if Arabic is supported.
2. Verify **Public Site**:
   - Hero Silhouette Test & fold balance
   - Multi-page navigation (all Navbar/Footer links load real pages, zero 404s)
   - Navbar open/close, mobile drawer scroll-lock, `Escape` key dismissal, no wrapping
   - Rendered `<head>` SEO (`<title>`, `<meta name="description">`, `canonical`, `application/ld+json`, `/sitemap.xml`, `/robots.txt`)
3. Verify **Admin Dashboard (`/admin`)**:
   - Sidebar navigation to independent routes (no pages crammed into tabs)
   - Click `+ New` and row `View` / `Edit` icons -> confirm Modals/Sheets open & submit cleanly
   - Click `Delete` -> confirm `AlertDialog` opens (zero native browser dialogs)
   - Confirm DataTable pagination updates URL params and reloads server data
   - Confirm `Sonner` toast renders cleanly in LTR and RTL with zero console errors.

## Layer 3: Fresh-Context Reviewer & Report

Run `mo-review` (`mobrain-reviewer`) over the git diff, `PRODUCT.md`, `DESIGN.md`, and browser audit observations. Deliver a concise P0/P1/P2 report and final `PASS` / `FAIL` verdict.
