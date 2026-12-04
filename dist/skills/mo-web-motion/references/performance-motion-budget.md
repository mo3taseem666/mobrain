# Motion Performance Budget & Core Web Vitals Guardrails

Rich animation MUST coexist with fast page loads and 60fps mobile scrolling. Enforce this budget before shipping.

---

## 1. Core Web Vitals Targets (Award-Grade Floor)

| Metric | Target | Common Animation Killer | Fix |
| :--- | :--- | :--- | :--- |
| **LCP** | `< 1.5s` | 3+ second preloader hiding hero, lazy-loaded hero image | Mode A zero-veil OR `<= 1.4s` session-gated shutter; `priority` + `fetchPriority="high"` on LCP image |
| **CLS** | `< 0.05` | Measuring fonts late, injecting banners/headers without reserved height | `next/font` with `display: "swap"`, explicit `width`/`height` or `aspect-*` containers |
| **INP** | `< 100ms` | Heavy JS scroll listeners calling React `setState` on every tick | `useMotionValue`, `gsap.quickTo`, CSS custom properties via `rAF` |
| **FPS** | `60fps` | Animating `top`/`left`/`width`/`height`, huge stacked `blur-[120px]` + `drop-shadow` | Compositor-only `transform`, `opacity`, `clip-path` |

---

## 2. Property Performance Reference

| Safe (GPU Compositor) | Unsafe (Triggers Layout/Paint Thrash — Flagged by Lint) |
| :--- | :--- |
| `x`, `y` (`translate3d`) | `top`, `left`, `right`, `bottom`, `margin`, `padding` (`R11`) |
| `scale`, `scaleX`, `scaleY` | `width`, `height` (except CSS Grid `0fr -> 1fr`) (`R11`) |
| `rotate`, `skew` | Animating `filter: blur(...)` on large surfaces (`R12`) |
| `opacity` / `autoAlpha` | `transition-all` watching every property (`R13`) |
| `clipPath` (`inset(...)`) | `setState` inside `mousemove`/`pointermove` (`R15`) |
| Static directional scrim + single active `<img>` + `rAF translate3d` | Animated `@property` gradients, `<section onPointerMove>` `--var` radial repaints, Hero `>=2` `backdrop-blur-*` stacks (`R21`) |

---

## 3. React / Next.js Bundle & Layer Discipline

1. **Keep `page.tsx` & `layout.tsx` as Server Components (`R16`)**: Isolate animations inside small `"use client"` leaf islands (`<Reveal>`, `<HeroMotionStage>`) so static marketing copy and SEO content zero-cost SSR without hydrating entire pages.
2. **Use `<LazyMotion features={domAnimation} strict>` + `m.div` (`P05`)**: Drops initial Motion runtime footprint from `~34 KB` to `~4.6 KB`! Wrap `(site)` in `<MotionConfig reducedMotion="user"><LazyMotion features={domAnimation} strict>`.
3. **Code-Split Heavy Visuals**: Load WebGL shaders or canvas scenes via `next/dynamic(() => import("./HeroShader"), { ssr: false })`.
4. **Cap Promoted GPU Layers & Offscreen Work**: Keep concurrent `will-change: transform` elements `<= 3` per screen, and apply `content-visibility: auto; contain-intrinsic-size: auto 700px;` to long below-the-fold sections.

---

## 4. Mandatory Mobile & Touch Downgrades (`< 1024px` / `pointer: coarse`)

1. **Disable Mouse Parallax & Custom Cursors**: Touch devices have no persistent hover pointer; check `window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 1024`.
2. **Disable `syncTouch` in Lenis** (`syncTouch: false`): Native iOS/Android momentum scrolling outperforms synthetic touch interpolation.
3. **Compress Pinned Tracks**: Shorten `800vh` horizontal tracks to `450–500vh` on mobile so thumb scrolling never feels tedious.
4. **Throttle Shaders & Heavy Sheen**: Drop custom WebGL canvases to `24fps` at `0.38x–0.5x` resolution on mobile, and hide secondary multi-layered blur sheen divs (`hidden md:block`).
5. **Cleanup Always**: Every `useEffect` MUST revert GSAP context (`ctx.revert()`), cancel `requestAnimationFrame`, destroy `Lenis`, and disconnect `IntersectionObserver` / `ResizeObserver`.
