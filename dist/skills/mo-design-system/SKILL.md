---
name: mo-design-system
description: Model-invoked typography, color systems, RTL/Arabic rules, Taste Vault DNA, and anti-AI-slop visual styling for public websites. Do NOT use for /admin dashboards (use mo-fe-dashboard) or Lenis/GSAP motion setups (use mo-design-motion).
---

# MoBrain Visual Design System (`mo-design-system`)

Generic AI sites fail because they default to statistical averages—first-order tropes (purple gradients, Inter, centered 3-card heroes, emojis) or second-order escapes (cream+terracotta, acid-green on black, `01/02/03` numbering, eyebrow pills). Replace averages with deliberate craft grounded in the product itself.

## Surface Boundary: Public Pages vs. Dashboard Screens

- **Public pages (`(site)/`)** are read, scrolled, and remembered. Apply this skill (`mo-design-system`), `mo-design-signature` (21-primitive interactive showcase & section diversity), and `mo-fe-ia-nav`.
- **Admin / App screens (`(admin)/`)** are worked in daily. Handled by `mo-fe-dashboard` (quiet borders, utilitarian density, zero marketing hero flourishes). If a marketing page embeds product previews, render crisp domain frames—never gray skeleton bars.

## Tiered Enforcement Gates

### 1. FLOOR Gates (Never Ship)
- **Zero UI Emojis (`F01`)**: Never use emojis in headings, buttons, badges, nav items, cards, or alerts.
- **Phosphor Icons Only (`F03–F04`)**: Use `@phosphor-icons/react` (`regular`, `duotone`, `bold` weights for visual hierarchy). Never import `lucide-react` or use `Sparkles` / `Wand2`.
- **Contrast & Accessibility**: Minimum WCAG AA contrast (`4.5:1` body, `3:1` large text), visible `:focus-visible` outlines, semantic landmarks, single `<h1>` per page (`F06`), and `prefers-reduced-motion` support (`motion-reduce:`).
- **Truthful Content**: Zero invented client counts ("Trusted by 10,000+"), fake star ratings, or generic avatars.

### 2. REFLEX Gates (Rejected Unless Explicitly Justified)
Read [ai-slop-catalog.md](./references/ai-slop-catalog.md) for the complete ban list:
- **No Eyebrow Pills (`R01`)** or **Cliché Centered 3-Card Hero Formulas**.
- **No First-Order Tropes (`R02`, `R03`, `R05`, `R09`)**: Default fonts (`Inter`, `Geist`, `Geist_Mono`, `Roboto`, `Open Sans`, `system-ui`), `from-indigo/purple to-blue` gradients, `bg-clip-text` gradient headlines, "Elevate / Seamless / Supercharge" copy.
- **No Second-Order Escapes (`R04`)**: Unprompted cream+terracotta, near-black+acid-green, decorative `01 / 02 / 03` card clusters, coloring one word in the headline, or fake macOS window dots.
- **No Third-Order Sterile Wireframes (`P06`, `P08`, `P09`)**: Zero flat gray `1px`-box sites with empty `public/` folders, `> 2` border-nesting levels in the hero, short sub-viewport heroes (`< 100svh`), or `11px` box clutter on marketing heroes.

### 3. FINISH Craft, Visual Gravity & Workflow
1. **Reference-Beating Inspection (When URL/Screenshot/Zip Given)**: Inspect it at `1440×900` + `390×844` FIRST—never fall below Taste Vault benchmarks `0A–0G` in [taste-vault.md](./references/taste-vault.md).
2. **Commit `DESIGN.md` & Generate Bespoke Visuals First**: Pick distinct **Display + Body** AR & EN fonts ([arabic-rtl-typography.md](./references/arabic-rtl-typography.md)) and custom `public/images/` studio visuals (`P06`). Also see [design-directions.md](./references/design-directions.md) for palette/surface polarity craft.
3. **Full-Viewport `100svh` Hero Cold Sign-Off**: Build Navbar + Hero *alone* inside `min-h-[100svh]` first (`H1` `52–76px`, 4–9 words, `>= 40%` breathing room, zero next-section fold bleed) and verify visually across desktop/mobile/RTL before coding remaining bands.
4. **Signature Interactive Choreography & AR/EN RTL-First**: Pair `mo-design-signature` + `mo-design-motion` (`>= 5` distinct archetypes, `>= 3` 60fps primitives), Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end`), and generous Arabic heading line-height (`leading-[1.36–1.45]`).
