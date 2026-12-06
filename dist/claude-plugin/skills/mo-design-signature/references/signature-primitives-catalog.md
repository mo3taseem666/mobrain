# 21 Performance-Hardened Signature Primitives (60fps Catalog)

Instead of importing bloated third-party wrappers verbatim (which cause offscreen GPU burn, Retina DPR overload, and layout thrash), author clean local primitives inside `components/site/` using these production patterns.

---

## Naive Library Trap vs. MoBrain 60fps Upgrade

| Effect Idea | Naive Library Mistake | MoBrain 60fps Hardened Solution |
| :--- | :--- | :--- |
| **Metallic Border Highlight** | Spinning SVG path length, JS loop, or animated `@property` conic-gradient repainting 60–120x/s (`R21`) | Zero-paint optical top hairline `.border-beam::before` (`linear-gradient` static edge + `opacity` hover transition, `0 KB JS`, zero continuous repaints) |
| **Cursor Spotlight / Glow Card** | React `useState({ x, y })` inside `onMouseMove`, OR repainted CSS `radial-gradient(at var(--mx) var(--my))` on every move | Single pre-painted compositor orb `div` moved with `requestAnimationFrame` + `translate3d(x, y, 0)` + unmount `cancelAnimationFrame` (`0` re-renders, `0` gradient re-rasterization!) |
| **Interactive Particle / Dot Field** | `3x` Retina DPR, uncapped full-screen Three.js running forever offscreen | Light Canvas 2D `< 65` lines capped at `Math.min(dpr, 1.5)` + `IntersectionObserver` + `visibilitychange` (`R20`) |
| **Kinetic Rotating Headline** | Character-by-character `split("")` breaking Arabic ligatures | Whole-phrase `AnimatePresence` + `opacity` & `y` swap (`P11`, works identically in Arabic & Latin) |
| **Before / After Comparison** | Animating CSS `width`/`left` + broken RTL drag math | GPU `clip-path: inset(...)` synced to `--split` + `getBoundingClientRect()` directional math + keyboard `role="slider"` |
| **Hover Link Image Preview** | Fixed giant DOM portals causing scroll jump | `pointer: fine` fixed preview tracked via Motion `useSpring` + sibling-dimming (`opacity-40`) |

---

## Tier 1 — Zero-Paint CSS GPU Primitives

### 1. Optical Metallic Hairline `BorderBeam` (`app/globals.css`)
Subtle architectural/product metallic light edge without JavaScript timers or continuous `@property` gradient paint loops (`R21`):
```css
.border-beam {
  position: relative;
}

.border-beam::before {
  content: "";
  position: absolute;
  inset-inline: 16px;
  top: 0;
  height: 1px;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    transparent,
    var(--beam-color, rgba(200, 168, 128, 0.78)) 50%,
    transparent
  );
  opacity: 0.72;
  transition: opacity 220ms ease-out;
}

.border-beam:hover::before {
  opacity: 1;
}
```

### 2. Zero-Paint `rAF` `SpecularCard` (Pre-Painted GPU `translate3d` Orb)
Moves ONE pre-rasterized gradient orb inside `requestAnimationFrame` with `cancelAnimationFrame` unmount cleanup (`0` React state updates, `0` gradient re-rasterization per move):
```tsx
"use client";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

export function SpecularCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const orbRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const pendingRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !orbRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    pendingRef.current = { x: e.clientX - r.left - 112, y: e.clientY - r.top - 112 };
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const pos = pendingRef.current;
      if (orbRef.current && pos) {
        orbRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
    });
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerEnter={(e) => { if (e.pointerType === "mouse" && orbRef.current) orbRef.current.style.opacity = "1"; }}
      onPointerLeave={() => { if (orbRef.current) orbRef.current.style.opacity = "0"; }}
      className={`specular-card relative overflow-hidden ${className}`}
    >
      <div
        ref={orbRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 size-56 rounded-full opacity-0 transition-opacity duration-200 ease-out"
        style={{ left: 0, background: "radial-gradient(circle, rgba(142, 107, 67, 0.14) 0%, transparent 70%)", willChange: "transform, opacity" }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
```

### 3. `ExpandingAccordionGallery` (React Bits Accordion Gallery Pattern)
Replaces repetitive flat project cards on desktop (`md+`) with interactive kinetic panes (`flex-[3.4]` active vs. `flex-[1]` siblings) + responsive fallback on mobile:
```tsx
<div className="hidden h-[520px] gap-3 md:flex">
  {items.map((item, idx) => {
    const active = activeIdx === idx;
    return (
      <Link
        key={item.slug}
        href={`${prefix}/projects/${item.slug}`}
        onMouseEnter={() => setActiveIdx(idx)}
        onFocus={() => setActiveIdx(idx)}
        className={`group relative overflow-hidden rounded-2xl border border-stone-ink/12 transition-[flex-grow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          active ? "flex-[3.4]" : "flex-[1]"
        }`}
      >
        {/* Full-bleed Image + bottom readability scrim + clean fade swap between vertical index title and full brief */}
      </Link>
    );
  })}
</div>
```

### 4. CSS Scroll-Driven Scrub (`animation-timeline: view()`) + GPU `AuroraMeshStage` + SVG Grain
- Use `animation-timeline: view()` (`animation-range: entry 0% cover 32%`) as progressive enhancement inside `@supports (animation-timeline: view())` for zero-JS depth transitions.
- Never animate blurry CSS `filter: blur(...)` (`R12`) or stack multi-layer heavy shadows; pre-bake ambient radial gradients on a single composited backdrop layer animated subtly via `translate3d`/`scale` (`<= 3` GPU layers) + inline `<svg>` noise grain (`opacity-[0.035] pointer-events-none`).

---

## Tier 2 — Compositor Motion Primitives (`LazyMotion` + `m.*`)

### 5. `CompareScrubber` (GPU Before/After Interactive Split Slider — RTL-Native)
Shows real domain transformation directly on the landing page (Daylight ↔ Dusk architecture, Raw Log ↔ Structured Trace, Legacy Dashboard ↔ Clean UI, Uncalibrated ↔ Branded):
- Supports pointer drag, touch drag, AND accessible keyboard (`role="slider"`, `aria-valuemin={8}`, `aria-valuemax={92}`, `aria-valuenow`, `ArrowLeft`/`ArrowRight`).
- Uses `clipPath: isRtl ? \`inset(0 0 0 ${100 - split}%)\` : \`inset(0 ${100 - split}% 0 0)\`` on the foreground full-bleed media layer — never animating `width` (`R11`)!
- Position calculation maps clientX cleanly in both LTR and RTL (`isRtl ? (rect.right - clientX) / rect.width : (clientX - rect.left) / rect.width`).

### 6. `TracingSpineTimeline` (Aceternity Tracing Beam Upgraded for LTR & RTL)
Connects sequential process phases or milestones with a live `scaleY` bronze/signal beam driven directly by Motion `useScroll`:
```tsx
const trackRef = useRef<HTMLDivElement>(null);
const { scrollYProgress } = useScroll({
  target: trackRef,
  offset: ["start 75%", "end 65%"],
});
// Spine container placed logically via `start-4` (automatically flips LTR left / RTL right):
// <m.div style={{ scaleY: scrollYProgress, transformOrigin: "top" }} className="h-full w-full bg-stone-bronze-light" />
```

### 7. `StickyStackDeck` (Cards Pin & Stack on Scroll)
Each card sits inside a sticky wrapper (`sticky` with staggered `top: calc(96px + idx * 24px)`) while scroll progress gently scales earlier cards (`0.94..1`) without pinning the whole page uncomfortably or trapping keyboard focus.

### 8. `ScrollPerspectiveStage` (Interactive Showcase Tilt-to-Flat)
Hero/product workbench frame enters with a gentle `rotateX` (e.g., `[10, 0]`) and scale (`[0.95, 1]`) tied to `useScroll`, flattening cleanly into full clarity at reading position (`prefers-reduced-motion` stays flat at `rotateX: 0`).

### 9. `EditorialHoverIndex` (Awwwards / Skiper Journal & Project Index)
Replaces repetitive 3-column summary boxes with a crisp full-width hairline list (`divide-y`) + **Sibling-Dimming Focus Hover** (`group-hover/list:opacity-45 hover:!opacity-100 transition-opacity duration-200`) + desktop-only floating image card tracked smoothly via `useMotionValue` + `useSpring`.

### 10. `MorphingPillTabs` & `MorphingSharedCard` (`layoutId`)
- Category filters and mode switchers place `<m.span layoutId="active-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />` inside the active button (`h-10` identical height across all buttons -> `0px` vertical jump!).
- Clicking an item in a grid can morph smoothly into a shared detail drawer (`layoutId`) with `Escape` focus restoration.

### 11. `MediaBetweenHeadline` & Arabic-Safe `KineticRotatingPhrase`
- Inline visual slot between two balanced phrases opens horizontally on `whileInView` or hover (`width` is acceptable ONLY on inline decorative thumbnails if skipped under `reducedMotion`, OR better yet animate `scaleX` / `scale` + `opacity` for strict `R11` zero-layout-thrash compliance!).
- Kinetic headline switcher animates `AnimatePresence mode="wait"` over whole translated AR/EN phrases (`opacity: 0, y: 12` -> `opacity: 1, y: 0`), NEVER splitting Arabic words by character (`R19`).

### 12. `MagneticSpecularButton` (Desktop Fine-Pointer Only)
- Guards pointer listeners cleanly with `matchMedia("(pointer: fine)")`, drives `x`/`y` (`max ±6px`) via `useMotionValue` + `useSpring` (zero `setState`), pairs `active:scale-[0.97]`, and runs cleanly in `duration-200 ease-out`.

### 13. `StickySplitNarrative`
Scroll-linked left editorial thesis (`lg:sticky lg:top-28 lg:col-span-5`) paired with interactive right-hand proof modules (`lg:col-span-7`) so copy stays anchored while visuals evolve.

### 14. `AsymmetricInteractiveBento`
12-column uneven architectural proportions (`7/5` then `5/7` or `8/4`) mixing live mini-widgets (e.g. interactive material swatch inspector, acoustic/metric dial, interactive code/command copier, live schedule slot) instead of identical 3-box text cards.

### 15. `LiveInteractiveSandbox` (Domain-Native Calculator / Configurator / Filter Workbench)
Always include at least one tactile, interactive component directly relevant to the business: e.g., an architectural Material Tactility Swatch & Finish Board, SaaS Credit/Latency Estimator, Bilingual Code/Query Playground, or Flavor/Roast Selector.

---

## Tier 3 — Viewport-Culled Micro-Canvas (`< 65` Lines — Strictly Guarded by `R20`)

### 16. `InteractiveDotField` (Canvas 2D Magnetic Field)
Use when an atmospheric/developer/data-driven canvas fits the domain — NEVER as heavy WebGL bloat:
```tsx
"use client";
import { useEffect, useRef } from "react";

export function InteractiveDotField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5); // R20 mandatory DPR cap

    let w = 0, h = 0, raf = 0;
    let visible = false, tabActive = !document.hidden;
    const pointer = { x: -999, y: -999 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, w, h);
      const step = 28;
      for (let gx = step / 2; gx < w; gx += step) {
        for (let gy = step / 2; gy < h; gy += step) {
          const dx = pointer.x - gx;
          const dy = pointer.y - gy;
          const dist = Math.hypot(dx, dy);
          const pull = !reduced && finePointer && dist < 140 ? (1 - dist / 140) * 6 : 0;
          const ox = dist > 0 ? (dx / dist) * pull : 0;
          const oy = dist > 0 ? (dy / dist) * pull : 0;
          ctx.fillStyle = pull > 0.5 ? "rgba(212, 184, 146, 0.72)" : "rgba(255, 255, 255, 0.18)";
          ctx.beginPath();
          ctx.arc(gx + ox, gy + oy, pull > 0.5 ? 1.8 : 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (!reduced && visible && tabActive) raf = requestAnimationFrame(drawFrame);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && tabActive) drawFrame();
    });
    const onVis = () => {
      tabActive = !document.hidden;
      cancelAnimationFrame(raf);
      if (visible && tabActive) drawFrame();
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };

    resize();
    io.observe(canvas);
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    if (finePointer && !reduced) window.addEventListener("pointermove", onMove, { passive: true });
    if (reduced) drawFrame();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
```

---

## Tier 4 — 3D Spatial Hero & Context Cursor Primitives (`R20` / `R21` Hardened)

### 17. `HeroVolumetricRays` (Zero-Dependency WebGL1 `LightRays` / `Beams` Engine)
Inspired by React Bits `LightRays` / `Beams`, rewritten without `ogl`/`three.js` bundle overhead and guarded against headless/broken WebGL drivers (Codearia 2026 rule):
- Desktop (`>= 1024px` and not `(hover: none) and (pointer: coarse)`) ONLY, checking `e.pointerType === "mouse"` in listeners so hybrid/virtualized mice always work while touchscreens skip overhead; skipped cleanly under `prefers-reduced-motion: reduce`.
- Wraps `canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" })` in `try/catch` AND listens for `webglcontextlost` (`e.preventDefault()`), cleanly rendering `null` fallback rather than leaving a broken dark hole or throwing console errors.
- Caps pixel resolution to `Math.min(devicePixelRatio, 1.5) * 0.55`, throttles render ticks to `30fps` (`now - lastDraw >= 33`), pauses automatically via `IntersectionObserver` + `visibilitychange` (`R20`), and shifts beam color temperature seamlessly via uniform interpolation (`uDaylight`).

### 18. `Tilted3DPlate` (`preserve-3d` Perspective Focal Artifact — Zero Gradient Repaints)
Inspired by React Bits `TiltedCard` and Awwwards SOTD spatial plaques:
- Uses an auto-sleeping `requestAnimationFrame` lerp (`cancelAnimationFrame` on unmount, stopping at `0` CPU when mouse rests!) driving `perspective(1050px) rotateX(...) rotateY(...)` directly on the container ref (`0` React `setState`).
- Separates visual depth cleanly via `translateZ(18px)` architectural media crop + `translateZ(26px)` telemetry copy (`city`, `coordinates`, `numeral`) + ONE pre-painted GPU `translate3d` glare sheen orb (`top-0` + inline `style={{ left: 0 }}` to pass `R06`).

### 19. `ContextAwareCursor` (Studio Viewfinder & Semantic Action Badge)
Inspired by React Bits `TargetCursor` and Awwwards contextual cursors (`VIEW`/`عرض`, `OPEN`/`افتح`, `‹ DRAG ›`/`‹ اسحب ›`, `READ`/`اقرأ`):
- Strictly desktop `(hover: hover) and (pointer: fine)` and disabled under `prefers-reduced-motion`.
- Uses `dir="ltr"` overlay root so physical `(clientX, clientY)` coordinates align 1:1 on RTL `/ar` as well as `/en`.
- Animates strictly via GPU `transform: translate3d(...) scale(...)` and `opacity` (NEVER transitioning `width`/`height` on hover), resolving targets cleanly via `target.closest("[data-cursor], a, button, [role='tab'], [role='slider']")` without per-frame `getBoundingClientRect()` polling.

### 20. `TopographicMistCanvas` (Procedural WebGL Contour & Theme-Adaptive Mist — `R20`)
Distilled from *Material Flask* (`taste-vault.md` `0G`):
- Procedural 2-octave value noise + topographic contour isoline fragment shader (`fract(elev * 9.0)`) responding smoothly to cursor glow (`exp(-dist*dist*2.4)`) and switching cleanly between dark basalt and light mineral palettes via theme uniform `u_isDark`.
- Hardened per `R20`/`R21`: `try/catch` + `webglcontextlost`, `Math.min(devicePixelRatio, 1.5)` cap, `30fps` throttle, `IntersectionObserver` + `visibilitychange` auto-pause, and full WebGL resource teardown on unmount.

### 21. `RotatingWireframeCanvas` & Spring Ground-Shadow 3D Product Stage (`R20`)
Distilled from *Material Flask* (`taste-vault.md` `0G`):
- **Architectural/Product Wireframe Bento Tile**: Lightweight 2D canvas projection (`9` latitude ellipses + `12` meridian sin/cos paths) spinning continuously at `24/30fps` (boosting velocity smoothly on pointer hover) with `0` Three.js bundle weight and mandatory `IntersectionObserver` + `visibilitychange` pause + `Math.min(dpr, 1.5)` (`R20`).
- **Damped Spring Cutout + Counter-Moving Shadow**: Desktop pointer offset drives a velocity-damped spring tilt on transparent hero product cutouts (`rotateX/rotateY`) while translating an ellipse shadow opposite horizontally (`translateX(-curRotY * 1.4px)`), paired with zero-network `data-finish` CSS color calibration filters so swatch switches happen in `0ms`.
