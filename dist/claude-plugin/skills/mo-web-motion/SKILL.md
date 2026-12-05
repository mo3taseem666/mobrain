---
name: mo-web-motion
description: Model-invoked Lenis smooth scroll, GSAP ScrollTrigger, Motion (LazyMotion), splash curtains, and 60fps compositor discipline on (site)/ pages. Do NOT use inside /admin dashboards or static forms.
---

# MoBrain Motion Choreography & Smooth Scroll (`mo-web-motion`)

Motion separates forgettable templates from studio-grade websites—**when it serves hierarchy and preserves 60fps performance**. Never paste generic `fade-up` onto every div or block LCP behind a slow splash.

## 1. Engine Selection Matrix (Pick One Primary Engine Per Site)

| Project Shape | Primary Engine | Why |
| :--- | :--- | :--- |
| **Editorial, Scroll Storytelling, Pinned Timelines, Scrubbed Parallax** | `gsap` + `@gsap/react` (`useGSAP`) + `lenis` | Free `ScrollTrigger`, `SplitText`, `Flip`, scrubbed timelines, single-RAF ticker sync |
| **Interactive Product UI, Spring Physics, Layout Transitions, Modals/Menus** | `motion` (`motion/react` / `framer-motion`) + `lenis` | Declarative React `AnimatePresence`, `useSpring` mouse parallax, magnetic pulls |
| **Pure Editorial / Fast SaaS Docs** | CSS transitions + `lenis` (optional) | Zero extra JS weight when choreography is light |

> Use **one** primary engine per project unless a specific flagship studio site genuinely pairs `lenis` + `motion` for UI springs and a viewport-culled `mo-web-signature` micro-canvas (`Math.min(dpr, 1.5)` + `IntersectionObserver` + `visibilitychange`, `R20`). For curated 60fps interactive component recipes, pair with `mo-web-signature`.

## 2. Surface Boundary: Public `(site)/` ONLY

- **Enable** Lenis smooth scroll, splash choreography, hero image motion, and scroll scenes strictly inside public **`(site)/`** layouts.
- **NEVER** mount Lenis, custom cursors, or cinematic splash curtains inside **`(admin)/admin/`**—dashboards demand instant input responsiveness and zero scroll inertia.

## 3. Non-Negotiable Motion & Zero-Lag Performance Laws

1. **GPU Compositor-Only Properties**: Animate ONLY `transform` (`x`, `y`, `scale`, `rotate`), `opacity`, and `clip-path`. **NEVER** animate layout properties (`top`, `left`, `right`, `bottom`, `width`, `height`, `margin`, `padding`), **NEVER** animate `filter: blur(...)`, and **NEVER** use `transition-all` or stack `will-change` across many elements (`<= 3` concurrent promoted layers).
2. **RSC Page Purity & `<LazyMotion>` (~4.6 KB)**: Keep `page.tsx` and `layout.tsx` as **Server Components**; isolate animated blocks in tiny `"use client"` leaf islands. When using `motion`, wrap `(site)` in `<MotionConfig reducedMotion="user"><LazyMotion features={domAnimation} strict>` and use `m.div` (instead of full `motion`), and lazy-load WebGL/heavy canvases with `next/dynamic(..., { ssr: false })`.
3. **Zero-Rerender Tracking & Cleanup**: Drive mouse parallax, scroll progress rings, and cursors via `useMotionValue`/`useSpring`, `gsap.quickTo`, or direct DOM CSS custom properties (`element.style.setProperty("--progress", ...)`) inside `rAF`—**never `useState` inside `scroll` or `mousemove`**. Always pair every `requestAnimationFrame` with `cancelAnimationFrame` and every `new Lenis()` with `.destroy()`.
4. **Single RAF Loop & Route Scroll Reset with Lenis (`R22`)**: Set `html { scroll-behavior: auto; }` (`scroll-behavior: smooth` conflicts with Lenis!). Pair every `Lenis` mount with a `usePathname()` scroll-to-top reset (`<Suspense fallback={null}><RouteScrollReset /></Suspense>` calling `lenis.scrollTo(0, { immediate: true, force: true })` + `window.scrollTo({ top: 0, left: 0, behavior: "instant" })` while preserving `#hash` targets) so soft route changes never land mid-page (`R22`). Read [lenis-and-scroll-sync.md](./references/lenis-and-scroll-sync.md).
5. **Reduced Motion & Mobile Parity**: Honor `(prefers-reduced-motion: reduce)` globally (`gsap.matchMedia()` or `useReducedMotion`). Disable desktop-only mouse parallax and custom cursors on touch devices (`pointer: coarse` / `< 1024px`).
6. **Arabic-Safe & Descender-Safe Text Reveals (`P11`)**: NEVER split Arabic strings character-by-character (`split("")` breaks cursive ligatures!). Reveal Arabic and Latin headings and bordered card groups cleanly with GPU **`initial={{ opacity: 0, y: 16 }}` -> `whileInView={{ opacity: 1, y: 0 }}`** rather than leaving a persistent `clipPath: "inset(0 0 0% 0)"` inline after reveal (`inset(0%)` slices tall calligraphic serif descenders like `g`/`y`/`p` and shaves subpixel borders on rounded cards; reserve `clip-path` wipes for sharp rectangular media frames or reset `clipPath: "none"` on completion).
7. **Zero Installed-But-Dead Motion (`P07`)**: When `motion` or `gsap` is installed in `package.json`, marketing sections on `(site)/` MUST use active scroll-triggered choreography (`whileInView` / `ScrollTrigger`), subtle hero ambiance or spring mouse-parallax, floating-to-sticky morph navbars with a **full-viewport (`inset-x-0` child of `<header>`)** scroll-progress hairline, and smooth CSS Grid accordions—never leave sections completely static while shipping the motion runtime.
8. **Crisp Hover Transition Hygiene (`P10`)**: Every interactive `<button>`, `<a>`, and `<Link>` with visual `hover:` styling MUST pair explicit `transition-colors` / `transition-transform` at **`duration-200 ease-out`** (`200–250ms` max on cards)—**NEVER** ship `0ms` instant hover snaps (missing `transition-*`) and **NEVER** ship sluggish `>= 500ms` hover durations (`duration-500`/`duration-700`/`duration-1000` belong strictly to drawers, sheets, accordions, and scroll reveals).

## 4. Reference Playbooks (Read Per Task)

- **Lenis + GSAP ScrollTrigger Single-RAF & Modal Pause**: [lenis-and-scroll-sync.md](./references/lenis-and-scroll-sync.md)
- **Zero-Veil LCP vs. Session-Gated Shutter Splash + Hero Image & WebGL Motion**: [splash-and-hero-choreography.md](./references/splash-and-hero-choreography.md)
- **Pinned Horizontal Tracks, Progress HUD, Magnetic CTAs, & Easing Tokens**: [scroll-scenes-and-microinteractions.md](./references/scroll-scenes-and-microinteractions.md)
- **Core Web Vitals Budget (`LCP < 1.5s`, `60fps`) & Mobile Downgrade Rules**: [performance-motion-budget.md](./references/performance-motion-budget.md)
