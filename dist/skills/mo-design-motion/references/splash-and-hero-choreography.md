# Splash / Preloader & Hero Visual Choreography

Select **one** opening strategy in `DESIGN.md` based on the brand and performance target—never slap an unrequested 4-second blocking spinner onto a corporate or SaaS website.

---

## 1. Two Opening Strategies

### Mode A: Zero-Veil Instant LCP *(Recommended Default: Editorial, SaaS, Corporate, Commerce)*
- **Zero overlay blocking initial paint.** Hero headline and primary CTA render visibly in SSR HTML on frame 1 (`LCP < 1.2s`).
- **Opening Micro-Choreography**:
  - Animate a crisp architectural hairline (`.hero-rule` `scaleX: 0 -> 1`, `duration: 1.1s`, `power4.out`) and gentle secondary element entrances.
  - **Above-the-Fold Scroll Guard**: Whenever registering below-the-fold scroll reveals, skip anything already inside the viewport on initial load so the Hero never flashes invisible:
    ```ts
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    ```

### Mode B: Performance-Safe Cinematic Shutter Splash *(Creative Studios & Flagship Brand Launches)*
Inspired by multi-stage studio reveals (pixel -> brand mark -> staggered 10-column shutter curtain), hardened for 2026 Core Web Vitals:
1. **Total Duration Cap**: `1.1s – 1.6s` maximum (never trap first-time visitors for 3.5+ seconds).
2. **Session-Gated**: Store `sessionStorage.setItem("mobrain_intro_seen", "1")` so reload/back navigation and subpage deep links open instantaneously.
3. **Never Hide SSR Content Permanently**: Render children in DOM with `opacity: 1` behind the `fixed inset-0 z-[100]` curtain, and preload hero LCP images (`priority fetchPriority="high"`) so assets are decoded before the curtain lifts.
4. **GPU-Only Shutter Curtain Exit**: Animate 8–10 vertical columns using `scaleY: 1 -> 0` (`origin-top`, `stagger: 0.035s`, `ease: [0.76, 0, 0.24, 1]`) + `opacity`, NEVER animating `top`/`height`.
5. **Instant Bypass**: Immediately skip rendering when `prefers-reduced-motion: reduce` is active.

---

## 2. Hero Image & Centerpiece Visual Motion Recipes

Choose at least one tailored motion treatment when the Hero includes a product visual, 3D render, cutout, or editorial portrait:

### Recipe 1: Spring Mouse-Parallax + Scroll Depth Zoom *(Desktop `>= 1024px`)*
Gives floating 3D objects, cutouts, or device mockups physical weight without hurting mobile FPS:
```tsx
const mouseX = useMotionValue(0);
const mouseY = useMotionValue(0);
const springX = useSpring(mouseX, { damping: 40, stiffness: 120 });
const springY = useSpring(mouseY, { damping: 40, stiffness: 120 });
const { scrollYProgress } = useScroll();

const x = useTransform(springX, [-0.5, 0.5], ["-3%", "3%"]);
const y = useTransform(springY, [-0.5, 0.5], ["-2%", "2%"]);
const rotate = useTransform(springX, [-0.5, 0.5], [-6, 4]);
const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.12]);
```
*Attach mouse listener ONLY when `!reducedMotion && window.innerWidth >= 1024`.*

### Recipe 2: Counter-Parallax Backdrop Wordmark
Giant low-opacity or outlined brand typography behind the hero moves gently opposite scroll (`yPercent: -8` or `xPercent: -8` via GSAP `ScrollTrigger` `scrub: 1`), creating spatial depth with near-zero GPU cost.

### Recipe 3: Living Prismatic Sheen + GPU Glow Aura
- Place an ambient tinted halo div behind the hero asset (`bg-primary/20 blur-[90px] -z-10`) rather than expensive per-frame CSS `filter: drop-shadow(...)` animations.
- On desktop (`hidden md:block`), layer a subtle `mix-blend-overlay` duplicate cycling gently (`opacity: [0.2, 0.45, 0.2]`, `duration: 7s`) for metallic/glass objects.

### Recipe 4: Adaptive Duotone Artwork Tinting
When showcasing monochrome photography or industrial 3D renders across cards:
- Overlay a CSS `::before` pseudo-element with `background: var(--signal); mix-blend-mode: hue; pointer-events: none;` so artwork harmonizes dynamically with the brand palette (or live theme color switches).

### Recipe 5: Low-Power Interactive WebGL1 GLSL Ambient Shader *(Dark Creative Flagships)*
When building custom GLSL canvas backgrounds:
- Initialize with `powerPreference: "low-power"`, `alpha: false`, `antialias: false`.
- Scale canvas resolution (`0.7` desktop / `0.4` mobile) and cap framerate (`30fps` desktop / `24fps` mobile).
- Pause automatically offscreen via `IntersectionObserver`.
- Freeze `uTime` to a static ambient frame when `prefers-reduced-motion: reduce`.
- Always provide an identical static CSS `radial-gradient` fallback beneath the `<canvas>`.

### Recipe 6: Architectural Hairlines & Tactile Film Grain
- Subtle `4-column` vertical grid guides (`linear-gradient(to right, var(--line) 1px, transparent 1px)`, `background-size: 25% 100%`) add editorial rigor.
- Optional inline SVG `feTurbulence` film grain at `0.03–0.05` opacity with `transform: translateZ(0)` breaks flat digital banding without image requests.
