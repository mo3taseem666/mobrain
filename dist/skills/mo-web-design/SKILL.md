---
name: mo-web-design
description: Model-invoked visual design and Anti-AI-Slop discipline for public-facing websites. Activate whenever designing, styling, building heroes/sections, picking fonts/colors/icons, or polishing Arabic/English RTL websites.
---

# MoBrain Anti-AI-Slop Public Website Design (`mo-web-design`)

Generic AI sites fail because they default to statistical averages—first-order tropes (purple gradients, Inter, centered 3-card heroes, emojis) or second-order escapes (cream+terracotta, acid-green on black, `01/02/03` numbering, eyebrow pills). Replace averages with deliberate craft grounded in the product itself.

## Surface Boundary: Public Pages vs. Dashboard Screens

- **Public pages (`(site)/`)** are read, scrolled, and remembered. Apply this skill (`mo-web-design`), `mo-web-signature` (default studio interactive arsenal & section diversity), and `mo-web-ia-nav`.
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
- **No First-Order Tropes**: Default/starter fonts (`Inter`, `Geist`, `Geist_Mono`, `Roboto`, `Open Sans`, `system-ui`), `from-indigo/purple to-blue` gradients, `bg-clip-text` gradient headlines, `rounded-2xl shadow-lg` on every box, "Elevate / Seamless / Supercharge" copy.
- **No Second-Order Escapes**: Unprompted cream+terracotta ("Claude look"), near-black+acid-green, fake `01 / 02 / 03` card badges, coloring one word in the headline, or fake macOS window dots.
- **No Third-Order Sterile Wireframes**: Zero text-only flat `#F7F6F2` beige/gray `1px`-box sites with empty `public/` folders, `> 2` border-nesting levels in the hero, short sub-viewport heroes (`< 100svh`) leaking the next section above the fold, timid `24–30px` section headings, or `11px` dashboard-density clutter on marketing heroes (`ai-slop-catalog.md`).

### 3. FINISH Craft, Visual Gravity & Workflow
1. **Reference-Beating Inspection (When URL Given)**: Screenshot and critique any reference URL at `1440×900` + `390×844` FIRST—never fall below the **Minimum Studio Floor Benchmark** in `taste-vault.md`.
2. **Commit `DESIGN.md` & Generate Bespoke Visuals First**: Pick distinct **Display + Body** AR & EN fonts (`arabic-rtl-typography.md` — never a single bland face) and generate bespoke studio artwork/renders in `public/images/` (`image-generator`) if the user didn't supply imagery (`P06`).
3. **Full-Viewport `100svh` Hero Cold Review**: Build Navbar + Hero *alone* inside `min-h-[100svh]` first (`H1` `52–76px`, 4–9 words, `>= 40%` breathing room, max 2 nested borders, zero next-section leak). Render and verify screenshots at `1920×1080`, `1440×900`, `390×844`, and RTL before coding remaining bands and subpages.
4. **Signature Interactive Choreography & Non-Repeating Rhythm**: Never build static or repetitive equal-card websites—activate `mo-web-signature` + `mo-web-motion` (`P07` + `P12`) by default to pair `>= 5` distinct section archetypes with `>= 3` performance-hardened 60fps interactive primitives (`BorderBeam`, `--mx/--my` `SpecularCard`, `ExpandingAccordionGallery`, `CompareScrubber`, `TracingSpineTimeline`, `EditorialHoverIndex`, `MorphingPillTabs`) and full-bleed dark/light polarity bands.
5. **AR/EN RTL-First Execution**: Follow [arabic-rtl-typography.md](./references/arabic-rtl-typography.md) strictly—always use Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end`), curated AR+EN font pairings, and `paint-order: stroke fill` for outlined Arabic headings.
