---
name: mo-web-signature
description: Model-invoked Studio Masterpiece & Living Hero engine. Automatically activates on EVERY public website—even short prompts—enforcing interactive min-h-[100svh] Heroes (P13), >=5 non-repeating bands, and >=3 60fps primitives. Do NOT use for /admin screens.
---

# MoBrain Studio Signature Craft Engine (`mo-web-signature`)

Generic AI sites fail because they default to static wallpaper heroes and repetitive 3-column card boxes. Even from a minimal prompt (e.g., *"build me a website"*), MoBrain websites MUST ship **an unmistakable Living Hero stage** and **choreographed interactive depth** at **60fps (`LCP < 1.5s`, `CLS < 0.05`)**.

## Calibrated Dials & Steering Commands

- **Default Public Dials**: `DESIGN_VARIANCE=8` (asymmetric & editorial) · `HERO_ALIVE=8` (interactive Living Hero stage, never static photo + text) · `MOTION_INTENSITY=7` (purposeful scroll/pointer choreography) · `VISUAL_DENSITY=4` (generous whitespace). *(Admin `/admin` flips to `3 / 0 / 2 / 7`.)*
- **Steering Vocabulary**: `bolder` (push variance/hero to `9`) · `overdrive` (scene switcher + cursor light + scrubber/perspective) · `quieter` / `distill` (cut clutter) · `polish` (height parity, `subgrid` dividers, `200ms` hovers, unclipped descenders) · `critique` (scored review).

---

## 1. Zero-Prompt Masterpiece Default Contract (Mandatory on Every Public Site)

1. **Living Hero Stage (`LH1`–`LH5`, `P13`)**: NEVER ship a completely static Hero section! Choose 1 archetype from [living-hero-choreography.md](./references/living-hero-choreography.md) pairing a **zero-paint** multi-chapter scene/atmosphere switcher (`1` active background `next/image` inside `AnimatePresence`, matte semi-opaque fills, `scaleX` bar), **R20-hardened WebGL1 `HeroVolumetricRays`** (`30fps` + `try/catch` fallback), and a **3D `preserve-3d` `Tilted3DPlate`** + **`ContextAwareCursor`** — with Scene 1 `priority` LCP intact (`R21`).
2. **Signature Interactive Quota (`P12`)**: Every public homepage MUST commit and ship **`>= 3` distinct, domain-matched interactive primitives** chosen from [signature-primitives-catalog.md](./references/signature-primitives-catalog.md) (`19` hardened primitives):
   - **1 Atmospheric / 3D Stage Craft** (e.g., `HeroVolumetricRays` WebGL1, `Tilted3DPlate`, zero-paint optical hairline `BorderBeam`, DPR-capped/culled `InteractiveDotField`, or `ScrollPerspectiveStage`).
   - **1 Structural / Scroll Setpiece** (e.g., `ExpandingAccordionGallery`, `TracingSpineTimeline` via `useScroll`, `StickyStackDeck`, `StickySplitNarrative`, or `AsymmetricInteractiveBento`).
   - **1 Tactile / Context Delight** (e.g., `ContextAwareCursor` with bilingual `data-cursor` badges, `Daylight/Before-After CompareScrubber`, `EditorialHoverIndex`, `rAF` `translate3d` `SpecularCard`, `MorphingPillTabs` `layoutId`, or `LiveInteractiveSandbox`).
3. **Anti-Monotony Rule (`>= 5` Distinct Archetypes)**: Never place two consecutive homepage sections using the same symmetric grid/card structure. Consult [anti-template-section-choreography.md](./references/anti-template-section-choreography.md) and compose across **6 Hero silhouettes** (`H1`–`H6`) and **12 Section Archetypes**.
4. **Never Naive Copy-Paste**: Never dump unoptimized `three.js`, raw `ogl`, or heavy particle libraries verbatim from React Bits / Aceternity / 21st.dev. Always apply MoBrain's **3-Tier 60fps Hardening Ladder** below.
5. **Commit Choices in `DESIGN.md` First**: Before writing JSX, lock which `Living Hero (LH1–LH5)`, `Hero Silhouette`, `>= 5 Section Archetypes`, and `>= 3 Signature Primitives` fit this specific brand in `DESIGN.md` §§7–8.

---

## 2. The 3-Tier 60fps Hardening Ladder

Choose the lightest tier that delivers the visual spectacle without hurting LCP or mobile FPS:

| Tier | Mechanism | JS Cost | Ideal Signature Primitives |
| :--- | :--- | :--- | :--- |
| **Tier 1: Zero-Paint CSS GPU** | Optical static top hairline (`::before` `opacity` transition), `animation-timeline: scroll()/view()`, CSS `flex-grow` hover transitions (zero infinite `@property` gradient loops, `R21`) | **0 KB JS** | Optical `BorderBeam`, `ExpandingAccordionGallery`, `AuroraMeshStage`, SVG Grain |
| **Tier 2: Compositor Motion (`LazyMotion` + `m.*`)** | `useScroll`, `useTransform`, `layoutId`, auto-sleeping `rAF` `translate3d` / `preserve-3d` tilt, GPU `clipPath: inset(...)` on media only | **~4.6 KB** | `Tilted3DPlate`, `ContextAwareCursor`, `rAF SpecularCard`, `CompareScrubber`, `StickyStackDeck`, `ScrollPerspectiveStage`, `TracingSpineTimeline`, `EditorialHoverIndex`, `MorphingPillTabs`, `MagneticSpecularButton` |
| **Tier 3: Viewport-Culled Micro-Canvas / WebGL1 (`R20`)** | Standalone `<canvas>` / raw WebGL1 (`try/catch` context-loss fallback, `30fps` cap) | **0 External Deps** | `HeroVolumetricRays`, `InteractiveDotField`, `MagneticFluxLines` — MUST enforce `Math.min(dpr, 1.5)`, `IntersectionObserver` pause, `visibilitychange` sleep, `pointer: fine` guard, and `prefers-reduced-motion` static fallback (`R20`) |

---

## 3. Non-Negotiable Anti-Bloat & AR/EN RTL Rules

- **NEVER** call `setState` inside `onPointerMove`, `mousemove`, `scroll`, or `requestAnimationFrame` (`R15`), and NEVER run infinite `@property` gradient spins, `<section onPointerMove>` CSS-var radial repaints, stacked `backdrop-blur-*` Hero overlays, or 4 stacked `100vw` idle `<Image>` layers (`R21`).
- **NEVER** animate `filter: blur(...)` (`R12`), layout geometry (`top/left/width/height`, `R11`), or `transition-all` (`R13`).
- **Arabic / RTL Safety (`R17`/`R19`)**: Never split Arabic text character-by-character (`split("")`) inside kinetic headlines; rotate or reveal whole phrases with `opacity + y` (`P11`), keep Arabic display headings at `leading-[1.36–1.45]`, and flip scrubbers/chevrons cleanly under `[dir="rtl"]`.
- **Deep Playbooks (Read Before Building UI)**:
  - **Living Hero Architecture (`LH1`–`LH5` + LCP Rules)**: [living-hero-choreography.md](./references/living-hero-choreography.md)
  - **16 Performance-Hardened Primitives & Code Recipes**: [signature-primitives-catalog.md](./references/signature-primitives-catalog.md)
  - **Hero Silhouettes, 12 Section Archetypes & Industry Matrix**: [anti-template-section-choreography.md](./references/anti-template-section-choreography.md)
