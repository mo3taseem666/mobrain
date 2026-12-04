# MoBrain Websites Rules

Whenever building, editing, or auditing a Next.js website, marketing site, or Admin/CMS Dashboard, enforce these non-negotiable standards.

## Hard Floors (Never Ship Violations)

1. **Zero UI Emojis**: Never place Unicode emojis in JSX, buttons, cards, badges, headings, or nav links. Use `@phosphor-icons/react` exclusively.
2. **Phosphor Icons Only**: Never import `lucide-react`, mix icon libraries, or use cliché AI icons (`Sparkles`, `Wand2`, `WandSparkles`).
3. **No Browser Native Dialogs**: Never use `window.alert`, `window.confirm`, or `window.prompt`. Use `Sonner` toasts and `shadcn/ui` `AlertDialog`.
4. **Multi-Page By Default**: Unless the user explicitly asks for a single-page landing page, build real multi-page routes (`/` + subpages) with real content—never cram a whole website onto one scrolling page.
5. **Bespoke Anti-AI-Slop & Visual Gravity**: Reject First-Order slop (purple-blue gradients, centered 3-card hero, eyebrow pills, `bg-clip-text`), Second-Order escapes (cream+terracotta, near-black+acid-green, `01/02/03`, one-colored-word), AND Third-Order sterile wireframes (empty `public/` with zero bespoke imagery, repetitive `1px` beige box-inside-box clutter, timid `< 38px` `H2`s, dead motion). Match or beat any reference URL visually before coding subpages (`DESIGN.md` first), and always enforce a **full-viewport (`min-h-[100svh]`) Hero stage** with zero next-section bleed at `1440×900` or `1920×1080`.
6. **AR/EN, RTL-First Logical CSS & Custom Display/Body Fonts**: Never use default/starter fonts (`Inter`, `Geist`, `Geist_Mono`, `Roboto`, `Open Sans`, `Arial`, `Tahoma`, `system-ui`) on public websites—pair distinct **Display + Body** bespoke fonts for **both Arabic and English** (`Alexandria`/`Readex Pro` or `Cairo`+`Tajawal`, paired with `Bricolage Grotesque`/`Outfit`), use Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end`), keep Arabic heading line-height airy (`leading-[1.36–1.45]`, `ltr:` only for tight tracking/leading — `R19`), mirror only directional icons (`R17`), and sync `document.documentElement.dir` on client locale switches (`R18`).
7. **Next.js Recommended Defaults**: Use `create-next-app@latest --yes` defaults (TS, App Router, Tailwind v4, ESLint, bundled `AGENTS.md` docs) and separate `(site)` and `(admin)` route groups.
8. **Dashboard & CMS UX Laws**: Dedicated sidebar routes (no full pages inside tabs); standard CRUD in `Dialog`/`Sheet` (heavy rich-text editors in Wide Sheet or sub-route only); TanStack Table + `nuqs` URL pagination; direct Phosphor row actions (`<=3`) or `DropdownMenu` (`>3`).
9. **Full Technical SEO & GSC**: Ship `metadataBase`, `generateMetadata`, canonicals, `hreflang`, dynamic `sitemap.ts`, `robots.ts`, XSS-safe JSON-LD, and `/admin/seo` (GSC verification, GA4/GTM/Pixel, SERP preview, 301 redirects).
10. **Performance-Safe Motion, Optical Craft & Navigation**: Pick intentionally from the **10 Bespoke Menu Archetypes** (`mo-web-ia-nav`); mount `lenis` + GPU `transform`/`opacity` motion (`opacity+y` reveals without persistent `clip-path: inset(0%)` cropping descenders/cards per `P11`, serif `ltr:leading-[1.15+]`, `scale(0.97)` press, `550ms`/`240ms` drawers, full-width `<header>` scroll hairline, `duration-200 ease-out` crisp hovers per `P10`, `0px` adjacent control height parity, CSS `subgrid` divider alignment, low-alpha optical hairline hover borders) on `(site)/` ONLY (`html { scroll-behavior: auto; }`, LCP `< 1.5s`); never on `/admin`.
11. **Production Security Shield**: Never rely on middleware alone—enforce auth+RBAC+Zod inside every Server Action/Route Handler, isolate DB reads in `server-only` `dal/` returning narrow DTOs, sanitize rich HTML (`isomorphic-dompurify`), ship CSP/security headers, validate uploads/redirects, and never leak `NEXT_PUBLIC_*` secrets.
12. **Zero-Prompt Studio Signature Default (`mo-web-signature`)**: On EVERY public site—even minimal prompts like *"build me a website"*—ban repetitive card grids; choreograph `>= 5` distinct homepage archetypes and `>= 3` 60fps signature interactive primitives (e.g. `@property` BorderBeam, `--mx/--my` SpecularCard, `ExpandingAccordionGallery`, `CompareScrubber`, `TracingSpineTimeline`, `EditorialHoverIndex`, `MorphingPillTabs`, or `InteractiveDotField` with `Math.min(dpr, 1.5)` + `IntersectionObserver` pause per `R20`; audited by `P12`).

## Skill Routing

- Bootstrapping a new web app -> read `mo-web-init`
- Public site layout, typography, colors, RTL, hero -> read `mo-web-design`
- Signature 60fps interactive components & non-repeating section choreography -> read `mo-web-signature`
- Motion, Lenis scroll, splash, hero visual choreography, shaders -> read `mo-web-motion`
- Page routes, information architecture, Navbar/Menus -> read `mo-web-ia-nav`
- Admin Dashboard, CRUD modals, DataTable, alerts -> read `mo-web-dashboard`
- SEO, GSC verification, SERP editor, Redirects -> read `mo-web-seo`
- Security, auth DAL, Server Actions, CSP headers, uploads -> read `mo-web-security`
- Final lint, browser check, cold-eyes review -> read `mo-web-audit`
- Saving a new reference site -> read `mo-taste-add`
