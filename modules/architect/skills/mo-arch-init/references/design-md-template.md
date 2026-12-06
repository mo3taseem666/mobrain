# Durable Project Templates (`PRODUCT.md` & `DESIGN.md`)

Write both files at the project root before building UI so every agent turn and subagent stays aligned across all pages.

---

## `PRODUCT.md` Template

```markdown
# Product Truth — <Project Name>

## Core Purpose & Audience
- **What it does**: <1-2 crisp sentences>
- **Primary visitor goal (Public Site)**: <e.g., Book a consultation / Request demo / Buy products>
- **Primary operator goal (Admin CMS)**: <e.g., Publish bilingual articles, manage leads, configure GSC/SEO>
- **Languages & Direction**: <e.g., Bilingual Arabic (RTL) default + English (LTR)>

## Information Architecture (Public Routes)
- `/` — Homepage
- `/about` — Company story & leadership
- `/services` + `/services/[slug]` — Service catalog & details
- `/blog` + `/blog/[slug]` — Editorial articles
- `/contact` — Inquiry form & real office info
- `/privacy`, `/terms` — Legal pages

## Admin CMS Routes (`/admin`)
- `/admin` — Overview metrics
- `/admin/posts` — Articles (Table + Quick Modal; `/admin/posts/[id]/edit` for rich editor)
- `/admin/categories` — Categories (Dialog CRUD)
- `/admin/inquiries` — Contact leads (View Sheet + Status Dialog)
- `/admin/users` — Team & roles (Dialog CRUD)
- `/admin/seo` — GSC/GA4/GTM/Pixel + Per-Page SERP Editor
- `/admin/seo/redirects` — 301/302 Redirects Manager
- `/admin/settings` — Brand & site defaults

## Ground-Truth Constraints
- Real brand facts, metrics, and assets only; NEVER fabricate client logos, testimonials, or "10,000+ users".
```

---

## `DESIGN.md` Template

```markdown
# Design System — <Project Name>

## 1. Visual Direction
- **School**: <Clean Editorial | Precision SaaS | Warm Minimal | Bold Interactive | Swiss Architectural | Custom>
- **Core Idea**: <One concept derived from the product itself, not generic SaaS>
- **Navbar Archetype**: <e.g., Editorial Split Bar with Full-Width Drawer>

## 2. Typography (AR + EN Paired)
- **Arabic Display & Body**: `<e.g., IBM Plex Sans Arabic>` (`next/font/google`)
- **English Display**: `<e.g., Plus Jakarta Sans>`
- **English Body / Mono**: `<e.g., Plus Jakarta Sans>` / `<e.g., JetBrains Mono>`
- **Scale & Rhythm**: Hero H1 `clamp(2.5rem, 5vw, 4.75rem)`, tight display tracking (`-0.025em` LTR / `0` RTL), generous section breathing room.

## 3. Color System (Public Site)
- **Surface / Canvas**: `<#...>` (tinted neutral, never raw pure `#000` or generic `#f8fafc`)
- **Elevated Surface**: `<#...>`
- **Primary Ink**: `<#...>` (WCAG AA >= 4.5:1)
- **Muted Ink**: `<#...>` (WCAG AA >= 4.5:1)
- **Brand Primary Accent**: `<#...>` (used deliberately for primary CTAs/focus, not rainbow gradients)
- **Secondary Signal**: `<#...>`

## 4. Dashboard Tokens (`/admin`)
- Uses MoBrain Custom Tokens Preset (`shadcn/ui` + `@phosphor-icons/react`), tinted zinc/slate surface, sharp `1px` borders, `0.5rem` radius, `Sonner` toasts.

## 5. Icons & Media Rules
- **Icons**: `@phosphor-icons/react` ONLY (`regular` default, `duotone` for emphasis, `bold` for active nav). ZERO Unicode emojis in UI.
- **Imagery**: Real product screenshots or verified photography only; zero gradient blobs or empty decorative card grids.

## 6. Motion, Scroll & Splash Profile (`mo-design-motion`)
- **Primary Motion Engine**: `<gsap + @gsap/react | motion/react | CSS-only>`
- **Smooth Scroll**: `lenis` mounted on `(site)/` ONLY (`html { scroll-behavior: auto; }`, `RouteScrollReset` `R22`, disabled on `/admin` and under `prefers-reduced-motion`)
- **Opening / Splash Mode**: `<Zero-Veil Instant LCP | Session-Gated Shutter <= 1.4s>`
- **Hero Visual Choreography**: `<e.g., WebGL1 HeroVolumetricRays + Tilted3DPlate / TopographicMistCanvas / Spring Cutout + Counter Shadow>`
- **Performance Budget**: `LCP < 1.5s`, `CLS < 0.05`, `60fps` GPU compositor properties (`transform`, `opacity`, `clip-path` only; any custom `<canvas>` strictly capped at `Math.min(dpr, 1.5)` + `IntersectionObserver` pause `R20`; zero `@property` gradient loops or stacked Hero blurs `R21`)

## 7. Signature Interactive Arsenal (`mo-design-signature`, >= 3 60fps Primitives)
- **Atmospheric / 3D Stage Craft**: `<e.g., HeroVolumetricRays + Tilted3DPlate / TopographicMistCanvas + Optical BorderBeam>`
- **Structural / Scroll Setpiece**: `<e.g., ExpandingAccordionGallery + TracingSpineTimeline>`
- **Tactile "Show, Don't Tell" Delight**: `<e.g., Daylight/Dusk CompareScrubber + EditorialHoverIndex / Live Sandbox>`

## 8. Non-Repeating Section Choreography (>= 5 Distinct Archetypes)
- **Hero Silhouette (`H1`–`H6`)**: `<e.g., H1 — Atmospheric Full-Viewport Photo + Floating BorderBeam Case Plate>`
- **Band Sequence**: `<1. Expanding Gallery -> 2. Interactive Scrubber -> 3. Asymmetric Specular Bento -> 4. Dark Process Spine -> 5. Editorial Hover Index -> 6. FAQ + Closing Band>`
```
