# Living Hero Choreography (`LH1`–`LH5` — Never Ship a Static Wallpaper Hero)

The Hero (`min-h-[100svh]`) is the opening 2 seconds of a brand. Even with bespoke photography and great typography, a completely static image + static text reads flat. Pair instant LCP speed with purposeful living atmosphere and interaction (`P13-STATIC-HERO-STAGE`).

---

## Five Living Hero Archetypes (Pick One Intentional Match)

| Code | Archetype | Live Interactive Mechanics | Best For |
| :--- | :--- | :--- | :--- |
| **`LH1`** | **Interactive Scene Switcher + 3D Volumetric Rays & `Tilted3DPlate`** | 2–3 clickable/auto-advancing chapters docked inside the bottom strip (`scaleX` timer bar pausing on hover/focus/reduced-motion), single-image `<AnimatePresence mode="sync">` GPU crossfade, **R20-hardened WebGL1 volumetric light rays (`HeroVolumetricRays`, `30fps`, `try/catch` fallback)**, optional *Daylight ↔ 2400K Dusk* atmosphere shift synced with a **3D `preserve-3d` `Tilted3DPlate`** (`rAF` auto-sleep, `data-cursor="open"`), zero `@property` loops or Hero `backdrop-blur` | Architecture, hospitality, luxury retail, real estate |
| **`LH2`** | **Matte Mineral Stage + WebGL Shader & 3D Focal Artifact** | Tinted obsidian/mineral surface + `HeroVolumetricRays` / `InteractiveDotField` + fine-pointer `Tilted3DPlate` / 3D centerpiece + live interactive status/telemetry card (`0` full-viewport pointer CSS-var repaints) | AI platforms, fintech, hardware, consumer tech |
| **`LH3`** | **Kinetic Display + Scroll-Flattening Perspective Workbench** | Oversized serif/geometric headline (with subtle animated bronze hairline draw `scaleX: 0 -> 1` or Arabic-safe whole-phrase rotator) anchored cleanly above a live app/dashboard frame flattening smoothly on scroll (`rotateX: 10deg -> 0deg`) | Developer tools, SaaS workspaces, analytics |
| **`LH4`** | **Live Command / Estimator Hero Workbench** | Minimal left headline paired directly beside a tactile working mini-workbench (prompt presets, calculator slider, or bilingual API preview) ready to test inside the first fold | Dev APIs, pricing-transparent B2B tools |
| **`LH5`** | **Swiss Hairline Architectural Grid + Scrubbed Display** | Structural vertical column stripes (`25%`), `paint-order` hollow/solid display contrast, and matte telemetry plate or scroll-scrubbed depth markers | Design studios, galleries, editorial publications |

---

## 60fps Zero-Paint & LCP Engineering Rules for Living Heroes (`R21`)

1. **Mount Only One Active Hero Visual at Idle**: Mark Scene 1 `priority` / `fetchPriority="high"` with zero blocking opaque splash veil (`LCP < 1.5s`), and render **strictly 1 active `<Image>`** inside `<AnimatePresence mode="sync">` (swapping keys smoothly via GPU opacity fade — NEVER stack 3–4 full-viewport `100vw` photos simultaneously in the DOM under `opacity-0` or drive them via spring transforms).
2. **Zero Full-Section Paint Thrash (`R21`)**: NEVER attach `<section onPointerMove>` mutating `--hx`/`--hy` CSS custom properties over full-screen radial gradients, NEVER run infinite `@property` gradient loops (`conic-gradient` spin repaints 60–120x/s even when idle!), and NEVER stack `>= 2` `backdrop-blur-*` surfaces over a full-bleed Hero photo — use crisp matte semi-opaque surfaces (`bg-[#151412]/90`) and static directional contrast scrims instead.
3. **Auto-Advance Discipline**: If a multi-chapter switcher auto-cycles (`6–7s`), draw its timer strictly via GPU `scaleX`, pause automatically on `onMouseEnter` / `onFocusCapture` / `prefers-reduced-motion: reduce`, and support immediate click + `ArrowLeft`/`ArrowRight` navigation.
4. **Zero Fold Bleed (`P08`)**: Dock any chapter bar or spec strip **inside** the `min-h-[100svh]` flex-col hero container so on `1440×900` and `1920×1080`, `hero.bottom === viewport.height` with `0px` section #2 leak.
5. **Bilingual AR/EN Parity**: Mirror all directional arrows (`rtl:rotate-180`), flip linear scrims (`rtl:bg-gradient-to-l ltr:bg-gradient-to-r`), keep Arabic H1 at `leading-[1.36–1.42]`, and make mobile Hero CTAs clean (`w-full justify-between sm:w-auto`).
