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

### 0D. Curated Interaction Craft & 11-Pattern Navigation Benchmark (`mo-fe-ia-nav`)
- **Surface & Type Craft**: Warm stone neutral ramps (`hsl(30, 7%, 95%)`), hairline-ring depth (`0 4px 4px rgba(0,0,0,0.04), 0 0 0 1px rgba(0,0,0,0.08)` instead of muddy shadows), generous nested corner radii (`28px / 24px / 18px / 8px`), subtle optical dark-mode font-weight reduction (`~40–50` units less than light mode), nested pill-in-pill utility capsules, and hairline-outlined giant ghost footer wordmarks.
- **Tactile & Interactive Micro-Craft**: `scale(0.97)` press response, asymmetric open (`0.55–0.6s`, `[0.32, 0.72, 0, 1]`) vs. close (`0.24s`) drawers, zero-jitter segmented tabs (dual stacked weights + sliding pill indicator), sticky-left / `1px`-hairline numbered onboarding steppers, curved orbital preview rings, and sibling-dimming focus hovers (`opacity-35` on non-hovered items).
- **Navigation Craft Library**: Match site domain deliberately to one of the **11 Signature Menu Archetypes** in `mo-fe-ia-nav` (`navbar-craft-patterns.md`).

### 0E. Studio Signature Craft & 60fps Interactive Arsenal (`mo-design-signature`)
- **Zero-Prompt Default**: Even on short prompts (*"build me a website"*), never ship static corporate card grids—combine **>= 5 non-repeating homepage section archetypes** with **>= 3 performance-hardened 60fps primitives** from our `21`-primitive catalog (`R20` + `R21` + `P12`).

### 0F. 2026 Award-Grade 3D Hero, Context Cursor & Split-Media Nav Benchmark (`v1.15.0`)
- **Synthesized Inspirations**: React Bits (`LightRays`, `TiltedCard`, `TargetCursor`), Awwwards SOTD/SOTM spatial showcases (*Floema* 2026 interactive 3D surface preview, *Carles Faus Arquitectura*, *Saisei Architecture*), `details.so` Dynamic Capsule + Split-Media Deck, and Codearia 2026 WebGL context resilience.
- **3D Without Heavy External Bloat**: Pair zero-dep `HeroVolumetricRays` (raw WebGL1, `try/catch` + `webglcontextlost` fallback, `30fps` cap, `IntersectionObserver`-paused) and `Tilted3DPlate` (`preserve-3d` multi-depth layers + auto-sleeping `rAF` tilt + pre-painted glare orb) instead of heavy Three.js Hero wrappers.
- **Spatial Tool Cursor (`ContextAwareCursor`)**: Auto-sleeping GPU `translate3d` Studio Viewfinder + bilingual semantic action badges (`OPEN`/`افتح`, `VIEW`/`عرض`, `‹ DRAG ›`/`‹ اسحب ›`, `READ`/`اقرأ`).
- **Anti-Template Navigation (`details.so` Hybrid)**: Fixed constant-height Dynamic Capsule (`2x2` morphing index toggle + live `0`-rerender scroll ring `%`) opening an asymmetric Split-Media Studio Deck, locking scroll `CLS` at `0.00`.

### 0G. Material Flask (`e-commerce-landing-page.zip`) — Alpine Mineral E-Commerce & Interactive 3D Product Craft (`v2.0.0`)
- **Dual-Theme Mineral Palette (Zero `#000`/`#fff`)**: Alpine Mineral Light (`--bg: #f3f6f4`, `--surface: #e8eeea`, `--text-primary: #111614`, `--accent: #3d5740`) ↔ Alpine Basalt Dark (`--bg: #0c100e`, `--surface: #141a17`, `--text-primary: #eff3f1`, `--accent: #48634b`), locked consistently to `--radius-card: 12px` & `--radius-pill: 999px` with fixed dot-grain (`24px` step, `opacity: 0.025`).
- **Hero Stage (Procedural WebGL Contour Mist + Spring 3D Product + Counter Shadow)**: Topographic procedural WebGL shader (`heroCanvas`) layered cleanly beneath a floating product cutout tilted via damped velocity physics (`vel = (vel + acc) * 0.82`) paired with a counter-moving ground shadow (`translateX(-rotY * 1.4px)`) and zero-network CSS finish swatches (`data-finish` `filter: saturate/brightness/contrast` preserving specular studio lighting).
- **Pinned Dwell-Cadence `clip-path` Showcase (`+=280%`)**: 4 full-bleed environmental frames wiped with horizontal `clip-path: inset(...)`; captions swap ONLY after incoming media is `>= 90%` revealed, overlaid directly with crisp oversized type (no card box) and morphing pill dots (`24px -> 44px`).
- **Interactive Proof Sections**: Thermal Before/After slider hiding handle hairline near `0%/100%` edges + segmented `24h Cold / 12h Hot` quick-snap tabs (`380ms cubic-bezier(0.23,1,0.32,1)`), `7×2 + 5×1 + 5×1` 12-col asymmetric editorial bento housing a live 2D-projected 3D wireframe canvas (`specsCanvas`: `9` latitude rings, `12` meridians, hover speed boost, zero Three.js), live finish/size (`scale(0.94/1.0/1.06)`) configurator, and slide-over bag drawer (`cubic-bezier(0.32,0.72,0,1)`).
- **MoBrain Hardening Delta Applied**: Strip the raw reference's `html { scroll-behavior: smooth }` (`R10`), fixed `backdrop-filter: blur` overlays (`R21`), caption `filter: blur(3px)` fade (`R12`), and un-culled WebGL/2D `requestAnimationFrame` loops—enforce `R20` (`Math.min(dpr, 1.5)` + `IntersectionObserver` + `visibilitychange`), `R22` (`usePathname()` scroll reset), and `rtl:` logical CSS (`ms-/me-/start-/end-`).
