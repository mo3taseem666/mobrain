# Bespoke Navbar & Zero-Bug Menu Craft Patterns

Never repeat the generic "logo left, 4 gray links center, generic pill button right" header blindly. Select one archetype matching `DESIGN.md` and enforce the engineering contract below.

---

## 1. Five Distinct Navbar Archetypes

1. **Editorial Split Bar**: Brand wordmark at `start`, concise top navigation grouped cleanly with generous whitespace, single high-contrast CTA or subtle language/theme switcher at `end` separated by a `1px` architectural hairline border.
2. **Floating Precision Pill**: Compact centered floating container (`max-w-4xl`, subtle border + clean backdrop, NO heavy blurred glow) that shrinks slightly on scroll without hiding navigation or overlapping text.
3. **Minimalist Brand + Full-Bleed Menu Drawer**: Quiet top bar showing brand mark + clean `Menu` button + primary CTA; opening the menu reveals a full-screen structured editorial grid with primary routes, contact info, and language switch (ideal for Creative Studios & Luxury brands).
4. **Structured Command / Utility Bar**: Two-tier or utility-enhanced bar with top compact meta strip (locale toggle, support/status link, search trigger `Cmd+K`) above a crisp primary row with category mega-panels (ideal for Content Hubs, SaaS Docs, E-Commerce).
5. **Two-Tier Editorial Masthead**: Centered bold publication/brand title in top band + balanced horizontal category strip with crisp dividers below (ideal for Media, Magazines, and Editorial platforms).

---

## 2. Zero-Bug Nav Engineering Contract

Apply this exact pattern to prevent common AI menu bugs (stuck mobile drawers, broken keyboard nav, layout wrapping, z-index collisions):

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X, CaretDown } from "@phosphor-icons/react";

export function SiteNavbar({ items, locale }: NavbarProps) {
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

  // 2. Escape key & outside-click dismissal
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
- [ ] **No `role="menu"` on site links**: Use Disclosure (`button[aria-expanded]` + `<div id="...">` containing standard `<Link>` elements).
- [ ] **No Multi-Line Wrapping**: Test between `768px` and `1280px`—links never wrap onto two ugly lines (`whitespace-nowrap`, collapse early to drawer if >5 top-level links).
- [ ] **Hover + Click Parity**: If a mega-menu opens on hover, include `150ms` enter/leave timeout so diagonal cursor transit doesn't drop the panel, AND allow click/Enter toggle for touch and keyboard users.
- [ ] **Safe Z-Index Layering**: Header uses `z-40`, dropdown/mobile drawer uses `z-50`, modals use `z-60`—never eclipsed by hero images or sticky elements.
- [ ] **GPU-Only Drawer & Popover Motion**: Animate drawers/menus via `clip-path` or `transform` (`y: "-100%" -> 0`), NEVER layout `top: "-100%" -> 0`.
- [ ] **Mutually Exclusive & Mobile-Clamped Popovers**: Opening the mobile drawer MUST auto-dismiss any open utility popover (theme, color, locale), and dropdown panels MUST use `max-w-[calc(100vw-2rem)]` so they never clip off-screen at `375px–390px`.
- [ ] **Lenis Anchor Integration**: Same-page anchor links scroll smoothly via `window.__mobrainLenis?.scrollTo(target, { offset: -(headerHeight + 16) })` and call `stop()`/`start()` cleanly around drawers.
- [ ] **RTL Parity**: Mobile drawer slides from `end` or covers cleanly (`inset-0` / `end-0`), icons flip via `rtl:rotate-180`, spacing uses `ms-`/`me-`.
