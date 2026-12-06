# Scroll Scenes, Easing Tokens & Tactile Micro-Interactions

Motion vocabulary inspired by `animations.dev` (Emil Kowalski), Swiss editorial craft, and flagship studio sites.

---

## 1. Curated Easing & Duration System (`lib/motion.ts`)

Ban `animate-bounce` and cheesy elastic springs. Standardize on purposeful curves:

```ts
export const EASE = {
  smooth: [0.16, 1, 0.3, 1] as const,   // Decisive deceleration for editorial & hero reveals
  curtain: [0.76, 0, 0.24, 1] as const, // Symmetrical power curve for shutter & drawer wipes
  snappy: [0.4, 0, 0.2, 1] as const,    // Crisp UI state & hover feedback
} as const;

export const DURATION = {
  micro: 0.22,    // Button hover, icon nudge, badge shift (180–260ms)
  ui: 0.35,       // Menus, tabs, popovers, cards (280–400ms)
  editorial: 0.85 // Masked headlines, media curtains (700–1100ms)
} as const;
```

---

## 2. Arabic-Safe & Descender-Safe Line Reveal (`[data-reveal]` / `<RevealLine />`)

- **Works cleanly in both English (LTR) and Arabic (RTL)** without breaking cursive Arabic ligatures or clipping tall calligraphic serif descenders (`g`, `y`, `p`, `j`) and rounded card borders (`P11-PERSISTENT-CLIPPATH-CROP`):
```tsx
// Prefer clean GPU opacity + transform (no persistent clipPath inset box):
initial={{ opacity: 0, y: 16 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, margin: "-60px" }}
transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
```
- **Avoid leaving `clipPath: "inset(0 0 0% 0)"` permanently applied** on headings or bordered cards: a zero-inset `clip-path` clips at the exact border-box edge, slicing calligraphic descenders when line-height is compact and shaving subpixel border/shadow anti-aliasing. If a rectangular media shutter uses `clipPath`, reset `clipPath: "none"` on completion.
*(In RTL hover menus/buttons, flip directional hover arrows with `rtl:rotate-180` and inverse translate direction `group-hover:translate-x-1 rtl:group-hover:-translate-x-1`.)*

---

## 3. Signature Scroll Setpieces

### A. Pinned Horizontal Showcase (`sticky top-0 h-screen`)
Ideal for 4–6 sequential process stages or flagship product chapters:
- Outer track sets scroll height (`h-[420vh] lg:h-[600vh]`); inner sticky frame stays `h-screen overflow-hidden`.
- **No Overlapping Handoff Bug**: If transitioning into a zoom finale, fade the horizontal track OUT completely first (`[0.72, 0.80] -> [1, 0]`) BEFORE scaling the finale element IN (`[0.80, 1.0] -> scale [0.7, 1.08], opacity [0, 1]`). Never overlap fading cards against scaling white display type!
- **Zero-Rerender Phase Counter**: Update `"PHASE 03 / 06"` via `phaseRef.current.textContent = ...` inside `useMotionValueEvent`—never call `setState` on every scroll frame.

### B. Zero-Rerender Floating Section Progress HUD
When a section holds many items (e.g., 10+ projects), mount a floating progress & skip pill:
- Read scroll progress inside `requestAnimationFrame` and write `controlRef.current?.style.setProperty("--progress", progress.toFixed(4))`.
- Drive an SVG ring purely in CSS: `stroke-dasharray: 1; stroke-dashoffset: calc(1 - var(--progress));`.
- Hide & apply `inert` + `tabIndex={-1}` when outside the section or when menus open; include a keyboard skip link and Lenis `scrollTo` jump to the next landmark.

### C. Physics `MagneticButton` (Desktop Fine-Pointer Only)
- Guard with `window.matchMedia("(pointer: fine)").matches` so touch screens never get stuck offsets.
- Use `useMotionValue` + `useSpring({ damping: 15, stiffness: 150, mass: 0.1 })` for pointer attraction (`0.25–0.35` pull factor) and inner label micro-parallax (`1.3x`).

### D. Zero-JS Smooth Grid Accordion
Animate FAQ/archive disclosures smoothly with CSS Grid instead of `height: auto` JS thrashing:
```css
.accordion-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.55s cubic-bezier(0.16, 1, 0.3, 1);
}
.accordion-panel[data-open="true"] {
  grid-template-rows: 1fr;
}
.accordion-inner {
  min-height: 0;
  overflow: hidden;
}
```

### E. Full-Bleed Color-Band Polarity Shifts
Alternate full-bleed surface polarities across major sections (e.g., Warm Paper -> Deep Carbon Ink -> Brand Primary Signal -> Deep Paper) rather than trapping every section in identical gray boxes. Keep section transitions smooth (`450ms`).

---

## 4. Tactile Micro-Physics, Tabs & Navigation Kinetics

1. **Hover Transition Discipline (`200ms–250ms ease-out`, `P10`)**: Never ship an un-transitioned `hover:` button, link, or tab (`0ms` abrupt snap feels broken), and never apply sluggish `>= 500ms` transitions (`duration-500`, `duration-700`, `duration-1000`) to hover states. Standardize interactive buttons/links/tabs/icon nudges on **`transition-colors duration-200 ease-out`** / **`transition-transform duration-200 ease-out`** (`200ms`), and cards/table rows on **`200–250ms ease-out`**. Reserve `500–600ms` strictly for drawers, sheets, accordions, and scroll reveals.
2. **Tactile Press Feedback**: Apply consistent downward compression on interactive pills/buttons (`active:scale-[0.97] transition-transform duration-150 ease-out`) so clicks feel physically grounded.
2. **Asymmetric Sheet Open / Close Timing**: Use deliberate opening momentum (`0.55s–0.6s`, `cubic-bezier(0.32, 0.72, 0, 1)`) paired with snappy closing dismissal (`0.22s–0.26s`). Use subtle custom `linear()` or Motion springs (~4% overshoot) for tactile tab/pill settle.
3. **Choreographed Hero Entry Ladder**: Stagger chrome and headline arrival slightly (`header island 0ms` -> `header sides 120ms` -> `H1 mask 160ms` -> `subtitle 260ms` -> `CTAs 340ms`), keeping LCP media painted without a blocking curtain.
4. **Zero-Jitter Dual-Label Segmented Tabs**: Reserve bold label width statically (render regular label overlaid with invisible/crossfading semibold label inside the same CSS Grid cell, plus a crisp sliding white/contrast indicator pill) so switching active tab weight **never shifts neighbor tabs**.
5. **Sibling-Dimming Focus Hover**: On quiet editorial menus or logo strips, hold the hovered item at full `opacity-100` while softly dimming sibling items (`group-hover/list:opacity-35 hover:!opacity-100 transition-opacity duration-200`) to spotlight focus effortlessly.
6. **Kinetic Label Roll (LTR vs. RTL-Safe)**: In LTR Latin menus, staggered vertical character slot-rolls (`overflow-hidden` clip-mask with per-letter stagger) create playful precision; in **Arabic (`[dir="rtl"]`)**, NEVER split ligatures by character—animate whole words or whole lines smoothly inside an `overflow-hidden` mask instead.
7. **Pinned Dwell-Cadence `clip-path` Showcase (`+=280%`)**: For 3–4 fullscreen environment frames wiped chronologically with horizontal `clipPath: "inset(0 0 0 100%)" -> "inset(0 0 0 0%)"`, keep dwell spacing generous (`wipeStarts = [0.25, 1.3, 2.35]`), swap scene titles ONLY once the incoming frame reaches `>= 90%` reveal using crisp `opacity + translateY` transitions (never `filter: blur(...)` `R12`!), and sync clickable morphing pill indicators (`24px -> 44px`).
