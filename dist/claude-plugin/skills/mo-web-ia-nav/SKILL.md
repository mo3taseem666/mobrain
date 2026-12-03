---
name: mo-web-ia-nav
description: Model-invoked Information Architecture and Navbar engineering skill. Activate when planning website pages/routes or building/fixing navigation bars, mega-menus, dropdowns, and mobile drawers.
---

# Multi-Page IA & Bespoke Navbar Craft (`mo-web-ia-nav`)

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

1. **Choose an Intentional Navbar Archetype** (never a flat stock logo + 4 gray links + `Get Started` button unless `DESIGN.md` justifies it):
   - *Editorial Split Bar* / *Floating Precision Pill* / *Minimalist Brand + Full-Bleed Drawer* / *Structured Command & Utility Bar* / *Two-Tier Editorial Masthead*
2. **Zero-Bug Engineering Contract**:
   - **ARIA Disclosure Pattern**: Use `<nav aria-label="...">` + `<button aria-expanded={open} aria-controls="...">` for dropdown triggers—NEVER use `role="menu"` / `role="menubar"` for website navigation links (that pattern breaks Tab navigation and screen readers).
   - **Auto-Close on Route Change**: Watch `usePathname()` and close mobile drawers and dropdowns automatically whenever the route changes.
   - **Keyboard & Outside Dismissal**: Close cleanly on `Escape` (returning focus to the trigger button) and outside pointer click.
   - **Scroll-Lock, GPU Wipe & Focus Trap**: Mobile drawers MUST pause Lenis (`lenis.stop()`/`start()`), lock body scroll, animate with GPU-only `clip-path` or `transform` (never `top: "-100%"`), auto-dismiss any open utility popovers, trap focus, and stay above content (`z-40` header, `z-50` drawer/popover clamped to `max-w-[calc(100vw-2rem)]`).
   - **Hover Intent & Click Support**: Mega-menus / dropdowns MUST work via click/keyboard AND, if hover-enabled, include a ~150–250ms open/close hover intent delay so diagonal pointer movement never flickers.
   - **Active Link & RTL**: Highlight current route (`aria-current="page"`), keep top-level items to 4–6 concise links (no wrapping onto 2 lines at `md`/`lg`), and mirror all directional spacing/arrows via logical CSS (`ms-`, `me-`, `start-`, `end-`, `rtl:rotate-180`).
