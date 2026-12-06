---
name: mo-fe-ia-nav
description: Model-invoked multi-page Information Architecture, route blueprints, and zero-bug Navbar/Drawer engineering. Do NOT use for visual styling/colors (use mo-design-system) or /admin tables/modals (use mo-fe-dashboard).
---

# Multi-Page IA & Bespoke Navbar Craft (`mo-fe-ia-nav`)

AI agents routinely make two structural mistakes on websites:
1. Cramming an entire company or product onto **one long scrolling landing page** with dead `#hash` links instead of real pages.
2. Shipping **boring, buggy Navbars** whose dropdowns break keyboard focus, stay open after navigation, clip behind heroes, or misalign in RTL.

## Rule 1: Multi-Page Architecture By Default

- Unless the user **explicitly** asks for a "landing page", "one-pager", or "single page", ALWAYS architect a real multi-page website (`app/(site)/...`) with distinct, substantive routes.
- Consult [multi-page-blueprints.md](./references/multi-page-blueprints.md) for route maps across Corporate, SaaS, Studio/Agency, E-Commerce, Editorial/Blog, and Portfolio sites.
- Every route listed in the Navbar or Footer MUST resolve to a real `page.tsx` with unique `generateMetadata()`, meaningful content, breadcrumbs where appropriate, and internal links. Never ship `#` stub links!
- Separate Homepage summary bands from full detail pages: the homepage orients and routes visitors cleanly; `/services`, `/services/[slug]`, `/about`, `/blog/[slug]`, `/contact` carry the deep content.

## Rule 2: Bespoke, Zero-Bug Navbar & Menu Engineering

Read [navbar-craft-patterns.md](./references/navbar-craft-patterns.md) before coding any navigation component:

1. **Choose One of 11 Signature Menu Archetypes** (see `navbar-craft-patterns.md` — including `details.so` Dynamic Capsule + Split-Media Deck with `0.00` scroll CLS):
   - *Floating-to-Sticky Morph*, *Dynamic-Island Pill*, *Top Capsule-to-Media Card*, *Progressive Bento Morph*, *Staggered Multi-Band Curtain*, *Matte Dark Side + Micro-Accents*, *Bottom Morph Dock*, *Detached Card + Sibling-Dimming Serif*, *Diagonal Fullscreen + Portrait*, or *Physical Canvas Displacement* (`Push-Down` / `Page-Drop`).
2. **Zero-Bug Engineering Contract**:
   - **ARIA Disclosure Pattern**: Use `<nav aria-label="...">` + `<button aria-expanded={open} aria-controls="...">` for dropdown triggers—NEVER use `role="menu"` / `role="menubar"` for website navigation links (that pattern breaks Tab navigation and screen readers).
   - **Asymmetric Timing & Auto-Close**: Open sheets deliberately (`550–600ms`, `[0.32, 0.72, 0, 1]`), dismiss crisply (`220–260ms`), and watch `usePathname()` to close drawers/dropdowns automatically on route change.
   - **Keyboard & Outside Dismissal**: Close cleanly on `Escape` (returning focus to the trigger button) and outside pointer click.
   - **Scroll-Lock, GPU Wipe & Focus Trap**: Mobile drawers MUST pause Lenis (`lenis.stop()`/`start()`), lock body scroll, animate with GPU-only `clip-path` or `transform` (never `top: "-100%"`), auto-dismiss any open utility popovers, trap focus, and stay above content (`z-40` header, `z-50` drawer/popover clamped to `max-w-[calc(100vw-2rem)]`).
   - **Hover Intent & Click Support**: Mega-menus / dropdowns MUST work via click/keyboard AND, if hover-enabled, include a ~150–250ms open/close hover intent delay so diagonal pointer movement never flickers.
   - **Active Link & RTL**: Highlight current route (`aria-current="page"`), keep top-level items to 4–6 concise links (no wrapping onto 2 lines at `md`/`lg`), animate whole-word masks cleanly in `[dir="rtl"]` (never letter-split Arabic), and mirror spacing/arrows via logical CSS (`ms-`, `me-`, `start-`, `end-`, `rtl:rotate-180`).
