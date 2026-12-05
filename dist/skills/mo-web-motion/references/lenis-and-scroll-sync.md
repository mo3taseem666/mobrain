# Lenis Smooth Scroll & GSAP ScrollTrigger Sync (`lenis` v1.3+)

Use the official `lenis` package (never deprecated `@studio-freight/lenis` or `@studio-freight/react-lenis`).

---

## 1. Mandatory CSS Rule (`app/globals.css`)

```css
html {
  scroll-behavior: auto; /* NEVER set scroll-behavior: smooth when Lenis is active! */
}
```
Setting `scroll-behavior: smooth` fights Lenis on anchor links and programmatic scrolls, causing visible bounce/stutter.

---

## 2. Production `<SmoothScroll />` (Standalone / Motion Pattern)

Always store the `requestAnimationFrame` ID, cancel it on unmount, destroy Lenis cleanly, skip initialization when reduced motion is active, and **always render `<RouteScrollReset />` (Section 5 below, `R22`) alongside it** so Next.js route changes land at `y = 0`:

```tsx
"use client";

import { useEffect } from "react";
import Lenis from "lenis";

declare global {
  interface Window {
    __mobrainLenis?: Lenis;
  }
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const isMobile = window.innerWidth < 768;
    const lenis = new Lenis({
      duration: isMobile ? 1.05 : 1.25,
      lerp: isMobile ? 0.12 : 0.08,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.3,
      smoothWheel: true,
      syncTouch: false, // Keep native mobile momentum crisp
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    window.__mobrainLenis = lenis;

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__mobrainLenis;
    };
  }, []);

  return null;
}
```

---

## 3. Single-RAF Sync with GSAP `ScrollTrigger`

When pairing `lenis` with `gsap` + `ScrollTrigger`, **do NOT run two separate RAF loops**. Drive Lenis directly from `gsap.ticker` (multiplying `time` by `1000` because GSAP passes seconds while `lenis.raf` expects milliseconds):

```tsx
"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GsapLenisProvider() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    window.__mobrainLenis = lenis;

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__mobrainLenis;
    };
  }, []);

  return null;
}
```

---

## 4. Menus, Modals, & Nested Scroll Containers

- **Pause Lenis while Fullscreen Menus / Drawers are Open**:
  ```ts
  if (menuOpen) window.__mobrainLenis?.stop();
  else window.__mobrainLenis?.start();
  ```
- **Nested Scrollable Containers** (code blocks, command palettes, drawer lists): add `data-lenis-prevent` so wheel scrolling stays inside the container.
- **Smooth Anchor Links**:
  ```ts
  window.__mobrainLenis?.scrollTo(targetEl, { offset: -(headerHeight + 16), duration: 1.1 });
  ```
- **Route Isolation**: Mount `<SmoothScroll />` inside `(site)/layout.tsx` ONLY—never in root `app/layout.tsx` if `(admin)` shares that root layout.

---

## 5. Mandatory Route-Change Scroll-to-Top Reset (`R22`)

Soft App Router navigations in Next.js can preserve `Lenis`'s stale scroll coordinate (`animatedScroll`/`targetScroll`)—especially after scrolling down a long page, opening a scroll-locked menu (`lenis.stop()`), or using fixed `<header>` chrome—causing users to land mid-page or at the bottom of the next route.

ALWAYS render a `usePathname()` scroll-reset effect (wrapped in `<Suspense fallback={null}>` for `cacheComponents: true` compatibility) inside the `(site)/` client motion shell:

```tsx
"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function RouteScrollReset() {
  const pathname = usePathname();
  const prevPathRef = useRef<string | null>(null);

  useEffect(() => {
    const prev = prevPathRef.current;
    prevPathRef.current = pathname;
    if (prev === null || prev === pathname) return;

    const hash = window.location.hash;
    if (hash.length > 1) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        window.__mobrainLenis?.scrollTo(target, { immediate: true, force: true });
        return;
      }
    }

    const resetToTop = () => {
      document.body.style.overflow = "";
      window.__mobrainLenis?.scrollTo(0, { immediate: true, force: true });
      window.__mobrainLenis?.resize();
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };

    resetToTop();
    const rafId = requestAnimationFrame(resetToTop);
    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  return null;
}
```
