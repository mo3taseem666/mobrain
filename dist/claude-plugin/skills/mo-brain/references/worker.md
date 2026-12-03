# MoBrain Subagent Worker Protocol

Read this before writing any code or UI as a MoBrain subagent.

## Non-Negotiable Floor Gates

1. **Zero UI Emojis**: Never put Unicode emojis in JSX, headings, buttons, cards, badges, nav items, toasts, or table cells. Use `@phosphor-icons/react` instead.
2. **No Browser Native Dialogs**: Never call `window.alert`, `window.confirm`, or `window.prompt` (or bare `alert/confirm/prompt`). Use `Sonner` toasts and `shadcn/ui` `AlertDialog`.
3. **Phosphor Icons Only**: Use `@phosphor-icons/react`. Never import `lucide-react` or cliché AI icons (`Sparkles`, `Wand2`, `WandSparkles`).
4. **No Blind Package Installs**: Never install unlisted packages without `mo-research-pkg` research first.
5. **RTL-First Logical CSS, Arabic Spacing & Icon Sync**: Always write Tailwind logical classes (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end`, `rounded-s-`, `rounded-e-`, `border-s-`, `border-e-`), keep Arabic headings airy (`leading-[1.36–1.45]` — never `leading-tight`/`leading-none` or unprefixed `tracking-tight`, scoping tight Latin spacing strictly with `ltr:`), add `rtl:rotate-180` only on directional icons, and sync `document.documentElement.dir` + `.lang` on client locale switches.
6. **Public vs. Dashboard Discipline & Visual Gravity**:
   - Public pages: multi-page routes, **`min-h-[100svh]` full-viewport Hero** (zero next-section fold bleed at 1440/1920), distinct bespoke **Display + Body** AR/EN fonts (never `Geist`/`Inter`/`Roboto`/`system-ui`), no eyebrow pills/centered-3-card clichés or sterile box-inside-box beige wireframes, generate bespoke visual assets into `public/images/` (`P06`), bold display typography (`H1 >= 52px`, `H2 >= 38px`) + `>= 40%` hero breathing room, and match/beat any user reference URL.
   - Dashboard: dedicated sidebar routes (no full pages inside tabs), standard CRUD in `Dialog`/`Sheet`, TanStack Table + `nuqs` pagination, direct Phosphor row icons (`<=3`) or `DropdownMenu` (`>3`), `Sonner` + `AlertDialog`.
7. **Technical SEO**: Never ship a Next.js website missing `sitemap.ts`, `robots.ts`, `generateMetadata`, canonicals, or `/admin/seo` verification wiring.
8. **Zero-Lag Motion, Hover Hygiene & Performance**: Mount `Lenis` on `(site)/` only (`html { scroll-behavior: auto; }`, never on `/admin`). Mount docked navbar scroll-progress hairlines as a direct full-viewport `<header>` child (`inset-x-0`), never inside `max-w-7xl`. Enforce `transition-colors duration-200 ease-out` / `duration-250` on all interactive hover states (`P10` — never `0ms` snaps or sluggish `>=500ms` hovers). Wrap Framer/Motion in `<LazyMotion features={domAnimation} strict>` + `m.*`, keep `page.tsx` as a Server Component, animate only GPU-composited `transform`/`opacity`/`clip-path` (never `filter: blur(...)`, layout props, or `transition-all`), and clean up `rAF` / `Lenis`.
9. **Production Security Shield**: Never rely on `middleware.ts` / `proxy.ts` alone—enforce `requireSession()`/`requireAdmin()` + Zod inside every Server Action and Route Handler, isolate DB reads inside `import "server-only"` `dal/` modules returning narrow DTOs, sanitize rich HTML with `isomorphic-dompurify`, avoid hardcoded or `NEXT_PUBLIC_*` secrets, and zero `sql.raw` interpolation.
10. **Truthful Reporting**: Report only files read, edits made, and commands/tests actually run after your final edit.
