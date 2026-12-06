---
name: mo-design-signature
description: Model-invoked Studio Masterpiece & Living Hero engine. Automatically activates on EVERY public website—even short prompts—enforcing zero-paint min-h-[100svh] Heroes (P13), >=5 non-repeating bands, and >=3 primitives from our 21-pattern 60fps catalog. Do NOT use for /admin.
---

# MoBrain Studio Signature Craft Engine (`mo-design-signature`)

Generic AI sites fail because they default to static wallpaper heroes and repetitive 3-column card boxes. Even from a minimal prompt (e.g., *"build me a website"*), MoBrain websites MUST ship **an unmistakable Living Hero stage** and **choreographed interactive depth** at **60fps (`LCP < 1.5s`, `CLS < 0.05`)**.

## Calibrated Dials & Steering Commands

- **Default Public Dials**: `DESIGN_VARIANCE=8` (asymmetric & editorial) · `HERO_ALIVE=8` (interactive Living Hero stage, never static photo + text) · `MOTION_INTENSITY=7` (purposeful scroll/pointer choreography) · `VISUAL_DENSITY=4` (generous whitespace). *(Admin `/admin` flips to `3 / 0 / 2 / 7`.)*
- **Steering Vocabulary**: `bolder` (`9/9`) · `overdrive` (scene switcher + WebGL + scrubber/3D plate) · `quieter` / `distill` (cut clutter) · `polish` (height parity, `subgrid` dividers, `200ms` hovers, unclipped descenders) · `critique` (scored review).

---

## 1. Zero-Prompt Masterpiece Default Contract (Mandatory on Every Public Site)

1. **Living Hero Stage (`LH1`–`LH5`, `P13`)**: NEVER ship a static wallpaper Hero section! Choose 1 archetype from [living-hero-choreography.md](./references/living-hero-choreography.md) pairing a **zero-paint** multi-chapter scene/atmosphere switcher (`1` active background `next/image` inside `AnimatePresence`, matte fills, `scaleX` bar), **R20-hardened WebGL `HeroVolumetricRays` / `TopographicMistCanvas`** (`30fps` + `try/catch` fallback), and a **3D `preserve-3d` `Tilted3DPlate`** + **spring cutout + counter-shadow** + **`ContextAwareCursor`** — with Scene 1 `priority` LCP intact (`R21`).
2. **Signature Interactive Quota (`P12`)**: Every public homepage MUST commit and ship **`>= 3` distinct, domain-matched interactive primitives** chosen from [signature-primitives-catalog.md](./references/signature-primitives-catalog.md) (`21` hardened primitives):
   - **1 Atmospheric / 3D Stage Craft** (e.g., `HeroVolumetricRays` WebGL1, `TopographicMistCanvas`, `Tilted3DPlate`, `RotatingWireframeCanvas`, zero-paint optical hairline `BorderBeam`, culled `InteractiveDotField`, or `ScrollPerspectiveStage`).
   - **1 Structural / Scroll Setpiece** (e.g., `ExpandingAccordionGallery`, pinned 4-stage `clip-path` wipe showcase, `TracingSpineTimeline`, `StickyStackDeck`, `StickySplitNarrative`, or `AsymmetricInteractiveBento`).
   - **1 Tactile / Context Delight** (e.g., `ContextAwareCursor` with bilingual `data-cursor` badges, `Before/After CompareScrubber`, instant CSS `data-finish` swatch calibrator + scale configurator, `EditorialHoverIndex`, `rAF translate3d SpecularCard`, `MorphingPillTabs` `layoutId`).
3. **Anti-Monotony Rule (`>= 5` Distinct Archetypes)**: Never place consecutive homepage sections with identical grids. Consult [anti-template-section-choreography.md](./references/anti-template-section-choreography.md).
4. **Commit Choices in `DESIGN.md` First**: Before writing JSX, lock `Living Hero`, `Hero Silhouette`, `>= 5 Section Archetypes`, and `>= 3 Signature Primitives` in `DESIGN.md` §§7–8.

---

## 2. The 3-Tier 60fps Hardening Ladder & Guardrails (`R20` / `R21`)

- **Tier 1 (Zero-Paint CSS GPU)**: Static optical `.border-beam::before`, CSS Grid accordions, pinned `clip-path` media wipes (never persistent on text!), dot-grain overlays (`opacity: 0.025`).
- **Tier 2 (Compositor Motion `LazyMotion` + `m.*` ~4.6 KB)**: `useScroll`, `useTransform`, `layoutId`, auto-sleeping `rAF` `translate3d` / `preserve-3d` tilt, counter-moving ground shadows.
- **Tier 3 (Viewport-Culled `<canvas>` / WebGL `R20`)**: Zero heavy Three.js/ogl bloat; `Math.min(dpr, 1.5)` cap, `IntersectionObserver` + `visibilitychange` pause, `try/catch` + `webglcontextlost` safety, hybrid desktop pointer guard (`!(hover: none) and (pointer: coarse)` + `>= 1024px`).
- **Never (`R11–R15`, `R21`)**: No `setState` in `pointermove`/`scroll`, no infinite `@property` gradient loops, no `<section onPointerMove>` CSS-var radial repaints, no stacked Hero `backdrop-blur-*`, no `4x 100vw` idle `<Image>` stacks, and no `filter: blur(...)` transitions.
