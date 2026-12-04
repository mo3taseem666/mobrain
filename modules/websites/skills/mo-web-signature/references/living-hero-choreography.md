# Living Hero Choreography (`LH1`–`LH5` — Never Ship a Static Wallpaper Hero)

The Hero (`min-h-[100svh]`) is the opening 2 seconds of a brand. Even with bespoke photography and great typography, a completely static image + static text reads flat. Pair instant LCP speed with purposeful living atmosphere and interaction (`P13-STATIC-HERO-STAGE`).

---

## Five Living Hero Archetypes (Pick One Intentional Match)

| Code | Archetype | Live Interactive Mechanics | Best For |
| :--- | :--- | :--- | :--- |
| **`LH1`** | **Interactive Scene Switcher + Live Atmosphere Stage** | 2–3 clickable/auto-advancing chapters docked inside the bottom strip (`scaleX` timer bar pausing on hover/focus/reduced-motion), GPU opacity crossfade, optional live atmosphere mode toggle (e.g., *Daylight Sun ↔ 2400K Dusk*) synced with a floating `BorderBeam` dossier card + `0`-rerender cursor glow (`--hx`/`--hy`) + fine-pointer spring parallax | Architecture, hospitality, luxury retail, real estate |
| **`LH2`** | **Pointer-Reactive Deep Stage + Interactive Focal Artifact** | Tinted obsidian or mineral gradient canvas + `--hx`/`--hy` spotlight + fine-pointer spring-tilting centerpiece render / 3D artifact + live interactive status/telemetry card | AI platforms, fintech, hardware, consumer tech |
| **`LH3`** | **Kinetic Display + Scroll-Flattening Perspective Workbench** | Oversized serif/geometric headline (with subtle animated bronze hairline draw `scaleX: 0 -> 1` or Arabic-safe whole-phrase rotator) anchored cleanly above a live app/dashboard frame flattening smoothly on scroll (`rotateX: 10deg -> 0deg`) | Developer tools, SaaS workspaces, analytics |
| **`LH4`** | **Live Command / Estimator Hero Workbench** | Minimal left headline paired directly beside a tactile working mini-workbench (prompt presets, calculator slider, or bilingual API preview) ready to test inside the first fold | Dev APIs, pricing-transparent B2B tools |
| **`LH5`** | **Swiss Hairline Architectural Grid + Scrubbed Display** | Structural vertical column stripes (`25%`), `paint-order` hollow/solid display contrast, and subtle cursor or scroll-scrubbed depth markers | Design studios, galleries, editorial publications |

---

## 60fps & LCP Engineering Rules for Living Heroes

1. **Instant LCP First Frame**: Mark **ONLY Scene 1's hero visual** with Next.js `priority` / `fetchPriority="high"` and zero blocking splash opaque veil (`LCP < 1.5s`). Subsequent scene photos/assets load silently underneath or lazily after paint.
2. **`0`-Rerender Cursor Light & Depth**: Drive atmospheric spotlight gradients via `el.style.setProperty("--hx", ...)` + `--hy` on `<section>` and subtle background depth via `useMotionValue` + `useSpring` (`<= +-10px`) strictly when `e.pointerType === "mouse"` and `!useReducedMotion()` (`R15`). Never call React `useState` inside pointer move!
3. **Auto-Advance Discipline**: If a multi-chapter switcher auto-cycles (`6–7s`), draw its timer strictly via GPU `scaleX`, pause automatically on `onMouseEnter` / `onFocusCapture` / `prefers-reduced-motion: reduce`, and support immediate click + `ArrowLeft`/`ArrowRight` navigation.
4. **Zero Fold Bleed (`P08`)**: Dock any chapter bar or spec strip **inside** the `min-h-[100svh]` flex-col hero container so on `1440×900` and `1920×1080`, `hero.bottom === viewport.height` with `0px` section #2 leak.
5. **Bilingual AR/EN Parity**: Mirror all directional arrows (`rtl:rotate-180`), flip linear scrims (`rtl:bg-gradient-to-l ltr:bg-gradient-to-r`), keep Arabic H1 at `leading-[1.36–1.42]`, and make mobile Hero CTAs clean (`w-full justify-between sm:w-auto`).
