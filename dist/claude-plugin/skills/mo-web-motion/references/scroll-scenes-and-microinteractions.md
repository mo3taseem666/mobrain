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

## 2. Arabic-Safe Masked Line Reveal (`[data-reveal]` / `<RevealLine />`)

- **Works cleanly in both English (LTR) and Arabic (RTL)** because it never splits joined Arabic characters:
```tsx
// Parent wrapper: className="overflow-hidden"
// Motion child:
initial={{ clipPath: "inset(0 0 100% 0)", y: 16 }}
whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
viewport={{ once: true, margin: "-60px" }}
transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
```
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
