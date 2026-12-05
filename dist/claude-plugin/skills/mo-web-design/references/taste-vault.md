# MoBrain Personal Taste Vault

Curated visual DNA from benchmark websites. Distill principles, proportions, and craft—never clone brand assets verbatim.

Use `/mo-taste-add <url>` to analyze any new site you love and append its DNA here.

---

## Owner's Signature Benchmarks (Live-Verified Craft)

### 0A. `moataseem.com` — *Swiss Architectural Editorial & Zero-Veil Speed*
- **Hero DNA**: Zero blocking splash screen (instant LCP); 4-column hairline architectural grid (`25%` stripes); monumental `clamp(3.9rem, 9.4vw, 10rem)` stacked headline combining solid & hollow `-webkit-text-stroke` display lines; scrubbed horizontal watermark parallax; crisp `1.2s` GSAP `.hero-rule` draw.
- **Navbar DNA**: Fixed `72px` `1fr auto 1fr` grid with numbered `01–05` links, Paper/Ink theme switch, live Signal Color Picker (`clip-path` wipe), and full-viewport `clip-path` mobile curtain pausing Lenis cleanly.
- **Craft Lesson**: Dramatic full-bleed color-band polarity shifts (`#f1eee6` paper -> `#11110f` carbon -> `--signal` cobalt `#2349ff` -> `#e3ded2` deep paper), adaptive `mix-blend-mode: hue` project art tinting, zero rounded corners (`--radius: 0`), and a zero-rerender floating progress HUD (`--project-progress` SVG ring) solve long-list navigation without generic card grids.
- **Watch Out For**: Keep any header utility popovers clamped inside `390px` viewports and mutually dismissed when opening the mobile menu.

### 0B. `p-perfect.moataseem.com` — *Cinematic Obsidian Studio & Multi-Layer Motion Craft*
- **Hero DNA**: Interactive low-power WebGL1 GLSL fluid aurora shader (pointer wake ripples + click shockwaves + `IntersectionObserver` offscreen pause + `24/30fps` cap) + inline SVG film grain + 3-layer spring-tilting & scroll-zooming centerpiece crystal (`/hero-diamond-clean.png` with mouse `useSpring`, `mix-blend-overlay` sheen, and ambient GPU halo).
- **Motion & Scroll DNA**: `10`-column vertical shutter curtain splash, silk-damped Lenis (`duration: 1.5, lerp: 0.07`), physics `MagneticButton`s, `mix-blend-difference` custom pointer cursor (desktop `pointer: fine` only), sticky dual-column FAQ accordions, and a pinned `800vh` horizontal 6-phase card showcase.
- **Craft Lesson**: Layering subtle physical motion (shader wake + spring hero object + masked line reveals + magnetic CTAs) creates unmistakable studio craft—as long as splash duration stays capped/session-gated (`1.1–1.5s`) and pinned track fade-outs finish cleanly before finale zooms begin.

### 0C. Minimum Studio Floor Benchmark *(Guaranteed Across Every Future Website)*
- **Viewport Lock (`min-h-[100svh]`)**: Top Hero + docked proof strip must occupy **100% of the initial viewport** at `1440×900` and `1920×1080` (`P08`) — never cut short so the second section leaks into the opening screen.
- **Distinct Bespoke Typography (`R09` + `P09`)**: Zero starter/default faces (`Geist`, `Inter`, `Roboto`, `system-ui`). Every website loads dedicated **Display + Body** pairings for both Arabic (`Alexandria` + `Readex Pro`) and English (`Bricolage Grotesque` + `Outfit` or intentional equivalent).
- **Studio Polarity & Custom Art (`P06` + `P07`)**: High-contrast dark/light bookends, custom generated 3D/studio imagery in `public/images/` seamlessly radial-masked into the canvas, morphing floating-to-sticky glass nav, interactive showcase tabs (zero blurry screenshot boxes), and active `whileInView`/`useScroll` choreography.

---

## Curated Benchmarks

### 1. Stripe (`stripe.com`) — *Clean Editorial & Studio Craft*
- **Hero DNA**: Asymmetric left-aligned bold display statement + live interactive/angled financial UI visuals; zero eyebrow pills.
- **Navbar DNA**: Clean horizontal bar with wide, smooth, content-rich dropdown panels (`disclosure` behavior) and crisp CTA.
- **Craft Lesson**: Let surface rhythm (light paper -> deep slate contrast bands -> subtle diagonal shifts) create pacing instead of wrapping everything in identical cards.

### 2. Linear (`linear.app`) — *Precision SaaS / Product-Led*
- **Hero DNA**: Confident, ultra-concise product statement paired immediately with a real high-craft product workspace frame.
- **Navbar DNA**: Minimal low-height fixed bar with hairline border and high-contrast monochrome restraint.
- **Craft Lesson**: Every UI illustration is a razor-sharp representation of actual app interactions; motion feels engineered and instantaneous.

### 3. Raycast / Resend (`raycast.com` / `resend.com`) — *Precision SaaS / Developer Craft*
- **Hero DNA**: High-contrast focal preview showing real commands, code, or logs rather than abstract vectors.
- **Navbar DNA**: Focused top links + subtle shortcut/action affordance; zero bloat.
- **Craft Lesson**: Restraint in palette—90%+ neutral canvas/surfaces with deliberate signal highlights only where attention belongs.

### 4. Figma / Framer (`figma.com` / `framer.com`) — *Clean Editorial & Interactive Craft*
- **Hero DNA**: Playful yet disciplined editorial grid showing real creative tools in motion, strong display type scale.
- **Navbar DNA**: Clear multi-product navigation with well-structured mega-dropdowns and clean mobile drawer collapse.
- **Craft Lesson**: Expressive typography scale and crisp spacing create personality without leaning on generic gradients.

### 5. Apple / Aesop (`apple.com` / `aesop.com`) — *Warm Minimal & Luxury Brand*
- **Hero DNA**: Full-bleed imagery/studio composition with single clear message and abundant breathing room.
- **Navbar DNA**: Quiet top bar that steps back so photography and typography own the screen.
- **Craft Lesson**: Subtraction—remove extra labels, badges, and borders until every remaining pixel feels intentional.

---

## Owner Custom Vault Entries (`mo-taste-add`)

*(Add new sites via `/mo-taste-add <url>` below this line.)*

<!-- TASTE_VAULT_CUSTOM_ENTRIES -->

### 0D. Curated Interaction Craft & 10-Pattern Navigation Benchmark (`mo-web-ia-nav`)
- **Surface & Type Craft**: Warm stone neutral ramps (`hsl(30, 7%, 95%)`), hairline-ring depth (`0 4px 4px rgba(0,0,0,0.04), 0 0 0 1px rgba(0,0,0,0.08)` instead of muddy shadows), generous nested corner radii (`28px / 24px / 18px / 8px`), subtle optical dark-mode font-weight reduction (`~40–50` units less than light mode), nested pill-in-pill utility capsules, and hairline-outlined giant ghost footer wordmarks.
- **Tactile & Interactive Micro-Craft**: `scale(0.97)` press response, asymmetric open (`0.55–0.6s`, `[0.32, 0.72, 0, 1]`) vs. close (`0.24s`) drawers, zero-jitter segmented tabs (dual stacked weights + sliding pill indicator), sticky-left / `1px`-hairline numbered onboarding steppers, curved orbital preview rings, and sibling-dimming focus hovers (`opacity-35` on non-hovered items).
- **Navigation Craft Library**: Match site domain deliberately to one of the **10 Signature Menu Archetypes** in `mo-web-ia-nav` (`navbar-craft-patterns.md`) — including *Dynamic-Island Top Pill* (menu + theme + live scroll `%`), *Top Capsule-to-Media Card*, *Two-Stage Progressive Bento Morph*, *Staggered Multi-Band Curtain*, *Bottom Floating Morph Dock*, *Detached Serif Inset Card*, *Angled Diagonal Fullscreen*, and *Physical Canvas Displacement* (`Push-Down` / `Page-Drop`).

### 0E. Studio Signature Craft & 60fps Interactive Arsenal (`mo-web-signature`)
- **Zero-Prompt Default**: Even on short prompts (*"build me a website"*), never ship static corporate card grids—combine **>= 5 non-repeating homepage section archetypes** (`H1–H6` Hero -> Expanding Accordion Gallery -> Interactive Before/After Scrubber -> Asymmetric Specular Bento -> Scroll Tracing Spine -> Editorial Hover Preview Index) with **>= 3 performance-hardened 60fps primitives** distilled from React Bits, Aceternity UI, Magic UI, Motion Primitives, Fancy Components, and Skiper UI, stripping away WebGL/DPR/offscreen-rAF bloat cleanly (`R20` + `R21` + `P12`).

### 0F. 2026 Award-Grade 3D Hero, Context Cursor & Split-Media Nav Benchmark (`v1.15.0`)
- **Synthesized Inspirations**: React Bits (`LightRays`, `TiltedCard`, `TargetCursor`), Awwwards SOTD/SOTM spatial showcases (*Floema* 2026 interactive 3D surface preview, *Carles Faus Arquitectura*, *Saisei Architecture*), `details.so` Dynamic Capsule + Split-Media Deck, and Codearia 2026 WebGL context resilience.
- **3D Without Heavy External Bloat**: Pair zero-dep `HeroVolumetricRays` (raw WebGL1, `try/catch` + `webglcontextlost` fallback, `30fps` cap, `IntersectionObserver`-paused, shifting lighting color temperature with scene state) and `Tilted3DPlate` (`preserve-3d` multi-depth layers + auto-sleeping `rAF` tilt + pre-painted glare orb) instead of fragile heavy Three.js Hero wrappers.
- **Spatial Tool Cursor (`ContextAwareCursor`)**: Replace static OS arrows over showcase media with an auto-sleeping GPU `translate3d` Studio Viewfinder + bilingual semantic action badges (`OPEN`/`افتح`, `VIEW`/`عرض`, `‹ DRAG ›`/`‹ اسحب ›`, `READ`/`اقرأ`) gated strictly to desktop `pointer: fine`.
- **Anti-Template Navigation (`details.so` Hybrid)**: Replace generic floating-glass bars with a fixed constant-height Dynamic Capsule (`2x2` morphing index toggle + live `0`-rerender scroll ring `%`) opening an asymmetric Split-Media Studio Deck (sibling-dimming index + crossfading project preview card), locking scroll `CLS` at `0.00`.
