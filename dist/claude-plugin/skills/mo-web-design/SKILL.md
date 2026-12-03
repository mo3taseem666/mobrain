---
name: mo-web-design
description: Model-invoked visual design and Anti-AI-Slop discipline for public-facing websites. Activate whenever designing, styling, building heroes/sections, picking fonts/colors/icons, or polishing Arabic/English RTL websites.
---

# MoBrain Anti-AI-Slop Public Website Design (`mo-web-design`)

Generic AI sites fail because they default to statistical averages—first-order tropes (purple gradients, Inter, centered 3-card heroes, emojis) or second-order escapes (cream+terracotta, acid-green on black, `01/02/03` numbering, eyebrow pills). Replace averages with deliberate craft grounded in the product itself.

## Surface Boundary: Public Pages vs. Dashboard Screens

- **Public pages (`(site)/`)** are read, scrolled, and remembered. Apply this skill (`mo-web-design`) plus `mo-web-ia-nav`.
- **Admin / App screens (`(admin)/`)** are worked in daily. Handled by `mo-web-dashboard` (quiet borders, utilitarian density, zero marketing hero flourishes). If a marketing page embeds product previews, render realistic working UI fragments inside those frames—never gray skeleton bars.

## Tiered Enforcement Gates

### 1. FLOOR Gates (Never Ship)
- **Zero UI Emojis**: Never use emojis in headings, buttons, badges, nav items, cards, or alerts.
- **Phosphor Icons Only**: Use `@phosphor-icons/react` (`regular`, `duotone`, `bold` weights for visual hierarchy). Never import `lucide-react` or use `Sparkles` / `Wand2` / `Rocket`.
- **Contrast & Accessibility**: Minimum WCAG AA contrast (`4.5:1` body, `3:1` large text), visible `:focus-visible` outlines, semantic landmarks, single `<h1>` per page, and `prefers-reduced-motion` support (`motion-reduce:`).
- **Truthful Content**: Zero invented client counts ("Trusted by 10,000+"), fake star ratings, or generic "John Doe" avatars.

### 2. REFLEX Gates (Rejected Unless Explicitly Justified)
Read [ai-slop-catalog.md](./references/ai-slop-catalog.md) for the complete First-Order and Second-Order ban list:
- **No Eyebrow Pills**: Never stick an all-caps tracked badge/pill (`NEW · INTRODUCING`) above every headline.
- **No Cliché Centered Hero Formula**: Avoid `eyebrow + centered H1 + 2-line subtitle + 2 buttons + 3 icon cards`!
- **No First-Order Tropes**: Inter-only fonts, `from-indigo/purple to-blue` gradients, `bg-clip-text` gradient headlines, `rounded-2xl shadow-lg` on every box, "Elevate / Seamless / Supercharge" copy.
- **No Second-Order Escapes**: Unprompted cream+terracotta ("Claude look"), near-black+acid-green, fake `01 / 02 / 03` card badges, coloring one word in the headline, or fake macOS window dots.

### 3. FINISH Craft & Workflow
1. **Commit `DESIGN.md` First**: Pick one direction from [design-directions.md](./references/design-directions.md) + [taste-vault.md](./references/taste-vault.md) (including *Swiss Architectural Editorial* or Dynamic per-client) and lock its Motion Profile before coding sections.
2. **Hero-First Cold Review**: Build and render the Hero + Navbar *alone* first. Check silhouette, proportion, typography scale, real imagery, and Hero motion choreography (`mo-web-motion`) before generating the rest of the page.
3. **Motion, Lenis & Section Cadence**: Pair public pages with `mo-web-motion` (Lenis smooth scroll on `(site)/`, zero-veil vs. session-gated shutter splash, mouse-spring parallax on hero visuals, GPU-only `clip-path` reveals, and full-bleed color-band polarity shifts)—never repeat identical 3-column card grids down the page.
4. **AR/EN RTL-First Execution**: Follow [arabic-rtl-typography.md](./references/arabic-rtl-typography.md) strictly—always use Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end`), curated AR+EN font pairings, and `paint-order: stroke fill` for outlined Arabic headings.
