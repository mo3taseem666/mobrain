# Bespoke Navbar & Zero-Bug Menu Craft Patterns

Never repeat the generic "logo left, 4 gray links center, generic pill button right" header blindly. Pick one **Bespoke Navigation Archetype** suited to the brand's domain in `DESIGN.md` and enforce the zero-bug contract below.

---

## 1. Ten Signature Navigation Archetypes

1. **Floating-to-Sticky Morph Bar** *(SaaS & Multi-Page Platforms)*: Floating inset rounded glass capsule (`max-w-6xl`) over the dark/full-bleed Hero at `y=0`, smoothly morphing into a crisp full-width sticky header on scroll backed by a full-viewport-width GPU `scaleX` scroll-progress hairline.
2. **Dynamic-Island Top Morph Pill** *(AI Tools & Modern Product Sites)*: Compact top-center dark capsule combining `[=] Menu | Theme Toggle | Live Scroll %`; clicking expands a narrow (`~200–240px`), translucent frosted vertical drawer cleanly beneath the dark header cap *without dimming or blocking the live canvas behind it*, paired with LTR per-character slot-machine hover roll (or RTL masked whole-word roll in Arabic).
3. **Top Capsule-to-Floating Media Card** *(Hardware, Robotics, Flagship Tech)*: Whisper-quiet centered floating white pill `[mark | Brand | =]` that expands downward and outward into a bounded ~50%-width rounded modal card splitting navigation links (`start`) from a live contextual video/photo preview (`end`) that swaps as each link is hovered.
4. **Two-Stage Progressive Bento Morph** *(Multi-Category Retail & Industrial Brands)*: Compact trigger opens Stage 1 as a 50%-width stacked Bento drawer (`Primary Nav Card` over a full-bleed photographic `Contact` Bento card); hovering or selecting a top category dynamically unfolds Stage 2 into a full-viewport modular Bento grid of sub-collections and texture photography.
5. **Staggered Multi-Band Color Curtain** *(Aerospace, Automotive, Bold Launches)*: Full-width cream/surface top pill opens by dropping 3–4 horizontal brand-color layers (deep navy -> cobalt -> thin warm accent leading trim) down at staggered velocities/delays into a ~55%-height solid band with large scannable white links.
6. **Matte Obsidian Side Drawer + Electric Micro-Accents** *(Deep Tech, Clean Energy, Industrial)*: 50%-width matte dark (`#111310`) `end`-side drawer sliding over dimmed photography, featuring a 2x2 dot-grid toggle, 1 razor-sharp signal accent, a leading active bullet (`•`), inverted accent-fill secondary links, and chamfered CTAs.
7. **Bottom Floating Morph Dock** *(Mobile-First SaaS, Consumer Apps, Launch Microsites)*: Compact bottom-center floating capsule (`[=] | [Mark] | [Primary CTA]`) anchored in thumb reach; clicking dims the canvas lightly and morphs the dock upward into a concise frosted card directly above a circular `[×]` dismiss anchor.
8. **Detached Floating Card + Sibling-Dimming Serif List** *(Luxury, Fashion, Hospitality, Boutiques)*: Detached white rounded card inset cleanly from top/start/bottom viewport margins (never glued flush to screen edges) over a deeply blurred backdrop; large serif links highlight cleanly on hover while gently **dimming sibling items (`~0.3`)**.
9. **Angled Diagonal Fullscreen Curtain + Hover Portrait** *(Creative Studios, Design Agencies, Portfolios)*: A restrained `2–4°` diagonal plane wipe reveals a dark fullscreen studio canvas pairing a tall portrait frame (`start`, crossfading per hovered link) against stacked underlined links (`end`) and compact bottom studio metadata.
10. **Physical Canvas Displacement (`Push-Down Drawer` / `Page-Drop Spatial Deck`)** *(Architecture, Real Estate, Heavy Industry)*: Either physically pushes the entire page canvas downward into a dark shell to expose a crisp 3-column architectural top drawer (exiting with upward masked clip-out motion), OR scales and drops the live webpage to bottom-center (`~40%` preview) beneath 3–5 tall vertical category monolith cards with rotated editorial titles.
11. **`details.so` Dynamic Capsule + Split-Media Floating Studio Card (`#2 + #3` Hybrid)** *(Flagship Architecture, Design Practices, Creative SaaS)*: Fixed constant-height top bar (`h-[76px]`, zero `max-width`/`padding` transitions so scroll CLS stays `0.00`!) housing a tactile center capsule (`2x2` morphing dot-grid trigger + shortcut hint `M`, desktop quick links, and a `0`-rerender DOM-ref live SVG scroll ring `%`), expanding cleanly on click/shortcut into an asymmetric `500ms`/`220ms` split-media floating Studio Deck where the index column dims siblings on hover while the media panel crossfades smoothly to the hovered route's matching bespoke photo & coordinates.

### Domain -> Archetype Selection Matrix

| Website Type | Top Recommended Archetypes |
| :--- | :--- |
| **B2B SaaS / AI Platform** | #1 Floating-to-Sticky Morph, #2 Dynamic-Island Pill, or #7 Bottom Morph Dock |
| **Hardware / Robotics / Deep Tech** | #3 Top Capsule-to-Media Card, #5 Multi-Band Color Curtain, or #6 Matte Obsidian Side |
| **Creative Studio / Architecture** | #9 Diagonal Fullscreen + Hover Portrait or #10 Canvas Displacement |
| **Luxury / E-Commerce / Multi-Category** | #4 Two-Stage Progressive Bento Morph or #8 Detached Card + Sibling Dimming |

---

## 2. Zero-Bug Nav Engineering Contract

Apply this contract to prevent stuck drawers, broken keyboard navigation, multi-line wrapping, layout jitter, or RTL breaks:

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export function SiteNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  // 1. Auto-close all menus on navigation
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // 2. Escape key & outside-click dismissal (return focus to trigger)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        if (mobileOpen) {
          setMobileOpen(false);
          mobileToggleRef.current?.focus();
        }
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen]);

  // 3. Body scroll-lock + Lenis pause while mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (mobileOpen) {
      setOpenDropdown(null); // Mutually dismiss utility popovers
      window.__mobrainLenis?.stop();
    } else {
      window.__mobrainLenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      window.__mobrainLenis?.start();
    };
  }, [mobileOpen]);
  // ...
}
```

### Checklist Before Approving Any Navbar
- [ ] **No `role="menu"` on site links**: Use ARIA Disclosure (`<nav aria-label="...">`, `<button aria-expanded aria-controls>` + `<div id="...">` containing standard `<Link>` elements).
- [ ] **Asymmetric Open/Close Timing**: Sheets/drawers open with deliberate ease (`550–600ms`, `cubic-bezier(0.32, 0.72, 0, 1)`) and dismiss crisply (`220–260ms`) so they feel refined without feeling sluggish.
- [ ] **No Multi-Line Wrapping & Single Utility Controls**: Test `768px`–`1280px`—links stay `whitespace-nowrap`, and locale/theme controls never duplicate awkwardly between header and open mobile drawer.
- [ ] **Hover Intent + Click Parity**: Mega-menus include `150ms` enter/leave delay so diagonal pointer transit never drops the panel, AND support keyboard/click toggling.
- [ ] **Zero Scroll CLS on Fixed Headers**: Keep `<header>` `height`, `max-width`, and vertical padding locked constant across scrolled/unscrolled states—morph background/border color smoothly via `transition-colors duration-200 ease-out` so sticky scrolling introduces `0.00` layout shift.
- [ ] **Safe Z-Index Layering & GPU Motion**: Header `z-40`, drawer/dropdown `z-50`, modals `z-60`; animate strictly via `clip-path` or `transform` (`x/y/scale`, never `top: "-100%"` or `filter: blur()`).
- [ ] **Mutually Exclusive & Mobile-Clamped Popovers**: Utility popovers use `max-w-[calc(100vw-2rem)]` and close automatically when opening mobile navigation.
- [ ] **Full-Width Docked Scroll-Progress Bar**: Whenever a sticky/fixed navbar renders a `scaleX` scroll-progress hairline, mount it as a **direct child of the full-viewport `<header>` (`absolute inset-x-0 -bottom-px`)**—NEVER nest it inside an inner `max-w-7xl` / `max-w-6xl` content container—so it spans `100%` of the viewport width edge-to-edge (`origin-left rtl:origin-right`).
- [ ] **Arabic RTL Kinetic & `<html dir>` Sync Safety**: On `[locale]`/`[lang]` switchers, ALWAYS run `document.documentElement.dir = locale === "ar" ? "rtl" : "ltr"` + `.lang = locale` inside a client `useEffect` (so Tailwind `rtl:rotate-180` arrows never stay flipped backwards after soft `<Link>` switches to `/en`). Mirror drawers cleanly (`start-`/`end-`), put `rtl:rotate-180` strictly on directional icons (never symmetrical checkmarks/globes), and animate **whole-word/line masks** in `[dir="rtl"]` (never split cursive Arabic words into per-letter roll spans).
