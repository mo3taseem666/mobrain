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

| Safe (GPU Compositor) | Unsafe (Triggers Layout/Paint Thrash — Flagged by `R11`) |
| :--- | :--- |
| `x`, `y` (`translate3d`) | `top`, `left`, `right`, `bottom`, `margin`, `padding` |
| `scale`, `scaleX`, `scaleY` | `width`, `height` (except CSS Grid `0fr -> 1fr`) |
| `rotate`, `skew` | Animating CSS `border-width` |
| `opacity` / `autoAlpha` | Huge animated CSS `filter: drop-shadow(...)` on moving elements |
| `clipPath` (`inset(...)`) | Uncapped `mousemove` triggering React renders |

---

## 3. Mandatory Mobile & Touch Downgrades (`< 1024px` / `pointer: coarse`)

1. **Disable Mouse Parallax & Custom Cursors**: Touch devices have no persistent hover pointer; check `window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 1024`.
2. **Disable `syncTouch` in Lenis** (`syncTouch: false`): Native iOS/Android momentum scrolling outperforms synthetic touch interpolation.
3. **Compress Pinned Tracks**: Shorten `800vh` horizontal tracks to `450–500vh` on mobile so thumb scrolling never feels tedious.
4. **Throttle Shaders & Heavy Sheen**: Drop custom WebGL canvases to `24fps` at `0.38x–0.5x` resolution on mobile, and hide secondary multi-layered blur sheen divs (`hidden md:block`).
5. **Cleanup Always**: Every `useEffect` MUST revert GSAP context (`ctx.revert()`), cancel `requestAnimationFrame`, destroy `Lenis`, and disconnect `IntersectionObserver` / `ResizeObserver`.
