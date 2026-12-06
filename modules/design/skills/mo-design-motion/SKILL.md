---
name: mo-design-motion
description: Model-invoked Lenis smooth scroll, GSAP ScrollTrigger, Motion (LazyMotion), splash curtains, and 60fps compositor discipline on (site)/ pages. Do NOT use inside /admin dashboards or static forms.
---

# MoBrain Motion Choreography & Smooth Scroll (`mo-design-motion`)

Motion separates forgettable templates from studio-grade websites—**when it serves hierarchy and preserves 60fps performance**. Never paste generic `fade-up` onto every div or block LCP behind a slow splash.

## 1. Engine Selection Matrix (Pick One Primary Engine Per Site)

| Project Shape | Primary Engine | Why |
| :--- | :--- | :--- |
| **Editorial, Pinned Dwell Wipes, Scrubbed Parallax** | `gsap` + `@gsap/react` (`useGSAP`) + `lenis` | Free `ScrollTrigger`, dwell-gated `clip-path` wipes, single-RAF ticker sync |
| **Interactive Product UI, Spring Physics, Layout Transitions, Menus** | `motion` (`motion/react`) + `lenis` | Declarative React `AnimatePresence`, `layoutId`, damped springs |
| **Pure Editorial / Fast Docs** | CSS transitions + `lenis` (optional) | Zero extra JS weight when choreography is light |

> Pair with **`mo-design-signature`** for `R20`-hardened WebGL canvases (`HeroVolumetricRays`, `TopographicMistCanvas`, `RotatingWireframeCanvas`) and zero-paint `rAF` 3D tilt plates.

## 2. Surface Boundary: Public `(site)/` ONLY

- **Enable** Lenis smooth scroll, splash choreography, hero motion, and scroll scenes strictly inside public **`(site)/`** layouts.
- **NEVER** mount Lenis, custom cursors, or cinematic splash curtains inside **`(admin)/admin/`**.

## 3. Non-Negotiable Motion & Zero-Lag Performance Laws

1. **GPU Compositor-Only Properties (`R11–R13`)**: Animate ONLY `transform`, `opacity`, and `clip-path`. **NEVER** animate layout properties (`top`, `left`, `width`, `height`), **NEVER** animate `filter: blur(...)`, and **NEVER** use `transition-all`.
2. **RSC Page Purity & `<LazyMotion>` (~4.6 KB, `R16`, `P05`)**: Keep `page.tsx` and `layout.tsx` as Server Components; wrap `(site)` animations in `<MotionConfig reducedMotion="user"><LazyMotion features={domAnimation} strict>` + `m.div`.
3. **Zero-Rerender Tracking & Cleanup (`R14`, `R15`)**: Drive pointer/scroll effects via `useMotionValue`/`gsap.quickTo` or auto-sleeping `rAF` DOM transforms—never `useState` inside `scroll`/`pointermove`. Pair every `requestAnimationFrame` with `cancelAnimationFrame` and every `new Lenis()` with `.destroy()`.
4. **Single RAF Loop & Route Scroll Reset with Lenis (`R10`, `R22`)**: Set `html { scroll-behavior: auto; }`. Pair every `Lenis` mount with `<Suspense fallback={null}><RouteScrollReset /></Suspense>` calling `lenis.scrollTo(0, { immediate: true, force: true })` + `window.scrollTo({ top: 0, left: 0, behavior: "instant" })` (preserving `#hash` jumps) so multi-page navigations never land mid-page (`R22`). Read [lenis-and-scroll-sync.md](./references/lenis-and-scroll-sync.md).
5. **Reduced Motion & Hybrid Pointer Safety**: Honor `(prefers-reduced-motion: reduce)`. On touch/narrow screens (`< 1024px` or `(hover: none) and (pointer: coarse)`), disable hover tilt, volumetric WebGL, and custom cursors.
6. **Arabic-Safe & Descender-Safe Reveals (`P11`, `R19`)**: Never split Arabic glyphs (`split("")`). Reveal headings/cards with `opacity + y`, reserving `clip-path` wipes for rectangular media containers (never lingering `clipPath: inset(0%)` cropping text/borders).
7. **Zero Installed-But-Dead Motion (`P07`) & Hover Hygiene (`P10`)**: Keep active scroll choreography (`whileInView`/`ScrollTrigger`) whenever Motion/GSAP is installed, and enforce `duration-200 ease-out` on all interactive hover states.

## 4. Reference Playbooks (Read Per Task)

- **Lenis + GSAP Single-RAF, Modal Pause & Route Reset (`R22`)**: [lenis-and-scroll-sync.md](./references/lenis-and-scroll-sync.md)
- **Zero-Veil LCP vs. Shutter Splash + Hero Motion & WebGL**: [splash-and-hero-choreography.md](./references/splash-and-hero-choreography.md)
- **Pinned Dwell-Cadence Wipes, Progress HUD & Magnetic CTAs**: [scroll-scenes-and-microinteractions.md](./references/scroll-scenes-and-microinteractions.md)
- **Core Web Vitals Budget (`LCP < 1.5s`, `60fps`, `R21`)**: [performance-motion-budget.md](./references/performance-motion-budget.md)
