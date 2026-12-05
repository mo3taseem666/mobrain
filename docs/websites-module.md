# Websites Module Guide (`modules/websites/`)

`mobrain-websites` encodes a full production methodology for building bespoke Next.js websites paired with clean Admin/CMS dashboards and Technical SEO.

---

## 1. Full-Stack & Route Group Architecture (`mo-web-init`)
- **Next.js Recommended Defaults**: Bootstrapped via `create-next-app@latest --yes` (TypeScript, ESLint, Tailwind CSS v4, App Router, bundled `AGENTS.md` docs pointing to `node_modules/next/dist/docs/`).
- **Strict Route Group Isolation**:
  - `app/(site)/` (or `app/[locale]/(site)/`) for public marketing/content routes.
  - `app/(admin)/admin/` for server-guarded Admin & CMS workspaces with isolated tokens (`custom-tokens-preset.md`).
- **Database, Auth & Validation**: PostgreSQL + **Drizzle ORM** + **Better Auth** + **Zod** shared schemas.

## 2. Anti-AI-Slop Public Design (`mo-web-design`)
- **First-Order Bans**: Unicode UI emojis (`F01`), `lucide-react` / `Sparkles` (`F03`/`F04`), starter/default fonts (`Inter`, `Geist`, `Roboto`, `system-ui` — `R09`) or single uniform font (`P09`), purple-to-blue gradients (`R02`), `bg-clip-text` headlines (`R03`), centered 3-card heroes, "Elevate your workflow" copy (`R05`).
- **Second-Order Bans**: Unchosen cream+terracotta, near-black+acid-green, decorative `01 / 02 / 03` badges (`R04`), eyebrow pills (`R01`), one-colored-word headlines, fake window dots.
- **Third-Order Visual Gravity Bans**: Sterile beige/stone `1px`-box wireframes with empty `public/` folders (`P06`), short sub-viewport heroes (`< 100svh`, `P08`) leaking section #2 above fold, wall-of-text hero panels (`> 2` nested borders or `11px` micro-copy clutter), timid `24–30px` desktop `H2` headings, and installed-but-dead motion (`P07`).
- **Reference-Beating & Two-Phase Build**: Screenshot any reference URL at `1440×900` & `390×844` first; enforce Taste Vault benchmark `0C` (`min-h-[100svh]` Hero + distinct AR+EN Display+Body fonts); generate custom visuals into `public/images/`; sign off Hero + Navbar visuals before building 20+ backend/admin pages.
- **Design Schools & Signature Showcase Engine (`mo-web-signature`)**: Swiss Architectural Editorial, Clean Editorial & Studio Craft, Precision SaaS / Product-Led, Warm Minimal & Luxury Brand, Bold Interactive & Creative Agency — shipping **`>= 5` non-repeating section archetypes** and **`>= 3` zero-paint 60fps interactive primitives** (`HeroVolumetricRays` WebGL1, `Tilted3DPlate`, `ContextAwareCursor`, optical `.border-beam`, `rAF translate3d` `SpecularCard`, `ExpandingAccordionGallery`, `CompareScrubber`, `TracingSpineTimeline`, `EditorialHoverIndex`, `MorphingPillTabs`) even when given minimal prompts.
- **Hero-First Cold Review**: Hero + Navbar are built and visually verified at `1920×1080`, `1440×900`, and `390×844` before the remaining sections are authored.
- **AR/EN & RTL-First**: Paired bespoke Display + Body AR/EN Google Fonts (`Alexandria + Readex Pro` / `Bricolage Grotesque + Outfit`, etc.), Tailwind logical classes (`ms-/me-/ps-/pe-/start-/end-/text-start/text-end`), `paint-order: stroke fill` for outlined Arabic headings, BiDi isolation, and `rtl:rotate-180` directional icons.

## 3. Motion Choreography, Lenis Scroll & Performance (`mo-web-motion`)
- **Single-RAF Lenis + GSAP Sync & Route-Reset (`R22`)**: Official `lenis` mounted on `(site)/` ONLY (`html { scroll-behavior: auto; }`, `syncTouch: false`, disabled on `/admin` and under `prefers-reduced-motion`), paired with a `usePathname()` `<RouteScrollReset />` (`lenis.scrollTo(0, { immediate: true, force: true })` + `window.scrollTo`, `R22`) so soft route links never retain the previous page's deep scroll offset.
- **Opening Modes**: *Zero-Veil Instant LCP* (immediate SSR hero + crisp `1.2s` hairline draw) OR *Session-Gated Shutter Splash* (`<= 1.4s`, GPU `scaleY` columns, preloaded LCP hero visual).
- **Hero Visual & Shader Craft**: Spring mouse-parallax + scroll zoom (`>= 1024px`), `mix-blend-mode: hue` adaptive artwork tinting, and low-power interactive WebGL1 GLSL backgrounds (`24/30fps` cap + `IntersectionObserver` offscreen pause).
- **Scroll Scenes & Tactile Micro-Interactions**: Emil Kowalski easing curves, tactile `scale(0.97)` press response, crisp `200ms ease-out` hover transitions (`P10` — banning `0ms` snaps & sluggish `>=500ms` hovers), asymmetric `550ms`/`240ms` sheet transitions, hairline-ring depth, optical dark-mode weight compensation, zero-jitter dual-label segmented tabs, Arabic-safe word/line reveals (never splitting Arabic chars), sibling-dimming focus hovers, pinned horizontal tracks, floating progress HUDs, and `MagneticButton`s.
- **Core Web Vitals & Zero-Lag Budget**: Keep `page.tsx` as Server Components (`R16`), wrap animated client islands in `<LazyMotion features={domAnimation} strict>` + `m.div` (~4.6 KB), lazy-load WebGL via `next/dynamic(..., { ssr: false })`, ban animating `filter: blur(...)` (`R12`), `transition-all` (`R13`), and paint-thrashing `@property` gradient loops / `<section onPointerMove>` CSS-var repaints / stacked Hero `backdrop-blur-*` (`R21`), enforce `cancelAnimationFrame` + `.destroy()` cleanup (`R14`), and block `setState` in `mousemove`/`pointermove` (`R15`). Target `LCP < 1.5s`, `CLS < 0.05`, `INP < 100ms`, `60fps`.

## 4. Multi-Page IA & Zero-Bug Navbars (`mo-web-ia-nav`)
- **Multi-Page By Default**: Never cram a multi-section business site into one landing page unless explicitly requested. Ship real subpages (`/about`, `/services`, `/services/[slug]`, `/blog`, `/contact`, `/privacy`, `/terms`).
- **Zero-Bug Nav Contract (11 Signature Menu Archetypes)**: Deliberately choose per domain across `details.so` *Dynamic Capsule + Split-Media Deck* (`0.00` scroll CLS + live `0`-rerender scroll `%` ring), *Floating-to-Sticky Morph*, *Dynamic-Island Pill*, *Top Capsule-to-Media Card*, *Two-Stage Progressive Bento Morph*, *Staggered Multi-Band Curtain*, *Matte Obsidian Side*, *Bottom Morph Dock*, *Detached Floating Serif Card + Sibling Dimming*, *Diagonal Fullscreen + Portrait*, or *Physical Canvas Displacement*. Enforce ARIA Disclosure (`button[aria-expanded]`, never `role="menu"`), `usePathname()` auto-close, `Escape` + outside click dismissal, GPU-only drawer transitions, Lenis `stop()`/`start()`, mutually exclusive & mobile-clamped popovers (`max-w-[calc(100vw-2rem)]`), and RTL mirroring.

## 5. Dashboard & CMS UX Laws (`mo-web-dashboard`)
- **Dedicated Sidebar Routes**: Never cram whole pages into tabs.
- **Smart Modal/Sheet CRUD Law**: Standard CRUD opens in `Dialog`/`Sheet`; only heavy rich-text article editors open in a Wide Sheet or `/admin/posts/[id]/edit`.
- **DataTable + URL Pagination**: `@tanstack/react-table` + `nuqs` (`page`, `pageSize`, `q`, `sort`), direct Phosphor row icons (`<=3`) or `DropdownMenu` (`>3`), `AlertDialog` delete confirmation, and `Sonner` toasts.

## 6. Technical SEO & Google Search Console (`mo-web-seo`)
- **`metadataBase` + `generateMetadata()`** reading `site_seo_settings` from PostgreSQL (`verification.google`, `verification.other`, canonicals, `hreflang`, OG/Twitter).
- **Dynamic `app/sitemap.ts` & `app/robots.ts`** + XSS-safe co-located JSON-LD.
- **`/admin/seo` & `/admin/seo/redirects`**: Ready-made dashboard fields for GSC, Bing, GA4, GTM, Meta Pixel, Clarity; Per-Page SEO Editor with live Desktop/Mobile Google SERP Preview; and 301/302 Redirects Manager.

## 7. Production Security Shield (`mo-web-security`)
- **Defense Beyond Middleware (`CVE-2025-29927`)**: Every Server Action (`"use server"`), Route Handler, and `(admin)` Server Component verifies session, role (`RBAC`), ownership (`Anti-IDOR`), and Zod validation inside itself (`F12`).
- **`server-only` DAL & Narrow DTOs**: Keep DB access inside `dal/` marked with `import "server-only"`, returning explicit field projections rather than raw user rows.
- **Zero Injection & Secret Leaks**: Parameterized Drizzle queries only (`F11`), `isomorphic-dompurify` HTML sanitization (`F10`), JSON-LD `<` escaping, zero `eval()`/`innerHTML` (`F09`), zero hardcoded secrets (`F07`), zero `NEXT_PUBLIC_*` secrets (`F08`).
- **Headers, Uploads, Redirects & Rate Limits**: Production CSP + security headers (`poweredByHeader: false`, `nosniff`, `DENY`, `HSTS`), magic-byte upload validation (no raw SVGs), `isSafeRelativePath()` redirect guards, and rate limiting on `/api/auth/*` and public forms.

## 8. Three-Layer Audit & Taste Vault (`mo-web-audit`, `mo-taste-add`)
- Pre-delivery verification runs `mobrain lint --strict` (47 rules) + `pnpm audit --prod`, 4-viewport + `1920×1080` + RTL + live AR↔EN toggle click check + `prefers-reduced-motion` browser inspection (`range.getClientRects()`), Visual Gravity & reference comparison, live **Lighthouse & Chrome DevTools Performance Trace**, live security header/auth checks, and fresh-context `mobrain-reviewer`.
- Taste Vault includes live-verified benchmarks from `moataseem.com` and `p-perfect.moataseem.com`, and grows anytime via `/mo-taste-add <url>`.
