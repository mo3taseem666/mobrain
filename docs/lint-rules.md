# Mechanical Lint Rules Reference (`mobrain-lint.mjs`)

`mobrain-lint.mjs` enforces MoBrain standards mechanically across `.tsx`, `.jsx`, `.ts`, `.js`, and `.css` files (automatically skipping `node_modules`, `.next`, `dist`, `.git`, `*.d.ts`, `*.test.*`, and `*.spec.*`). Generated primitives under `components/ui/` are exempt from `Reflex`/`Finish` style rules (`R06`, `R13`, `P03`) while ALL `Floor` rules (`F01`–`F15`) remain enforced everywhere. Comments are stripped before matching while preserving line numbers and URL literals.

Run directly via the bundled plugin script (no npm publish required) or global `mobrain` CLI:
```bash
node ~/.gemini/config/plugins/mobrain-qa/scripts/mobrain-lint.mjs . --strict
# Or if globally linked: mobrain lint . --strict
```

---

## Exit Codes

| Exit Code | Meaning |
| :---: | :--- |
| `0` | Clean pass (or only `Reflex`/`Finish` findings when `--strict` is NOT set) |
| `1` | One or more `Reflex` findings detected while running with `--strict` |
| `2` | One or more `Floor` violations detected (never ship!) |

---

## Complete Rules Catalog (52 Rules)

### Tier 1: `FLOOR` Rules (Exit `2` — Cannot Be Ignored with `mobrain-ignore`)

| Rule ID | Target | What It Catches | Required Fix |
| :--- | :--- | :--- | :--- |
| `F01-NO-UI-EMOJI` | `.tsx/.jsx` | Unicode emojis (`\p{Extended_Pictographic}`, excluding `©`/`®`/`™`) in JSX/UI strings | Replace with `@phosphor-icons/react` |
| `F02-NO-BROWSER-DIALOG` | `.tsx/.jsx/.ts/.js` | `window.alert(`, `window.confirm(`, `window.prompt(` or bare calls | Use `Sonner` toasts and shadcn `AlertDialog` |
| `F03-NO-CLICHE-SPARKLES` | `.tsx/.jsx/.ts/.js` | Importing or rendering `Sparkles`, `Wand2`, `WandSparkles` | Pick domain-meaningful Phosphor icons |
| `F04-ICON-LIBRARY-DRIFT` | `.tsx/.jsx/.ts/.js` | Importing `lucide-react` | Standardize on `@phosphor-icons/react` |
| `F05-SEO-MISSING-ESSENTIALS` | Next.js `app/` | Missing `sitemap.ts`, `robots.ts`, or `metadata`/`generateMetadata` in root / `[locale]` / `[lang]` layout | Ship dynamic `sitemap.ts`, `robots.ts`, & metadata |
| `F06-SINGLE-H1` | `.tsx/.jsx` | Multiple `<h1>` elements inside a single page/component | Keep strictly one `<h1>` per page |
| `F07-NO-HARDCODED-SECRETS` | `.tsx/.jsx/.ts/.js` | Hardcoded tokens/API keys/private keys | Move secrets to server-only env vars |
| `F08-NO-PUBLIC-ENV-SECRETS` | `.tsx/.jsx/.ts/.js` | `NEXT_PUBLIC_*` vars containing `SECRET`/`PASSWORD`/`TOKEN`/`DATABASE_URL`/`KEY` | Rename without `NEXT_PUBLIC_` and isolate server-side |
| `F09-NO-UNSAFE-EVAL` | `.tsx/.jsx/.ts/.js` | `eval()`, `new Function()`, or direct `.innerHTML =` | Remove dynamic code/raw HTML injection |
| `F10-UNSAFE-DANGEROUS-HTML` | `.tsx/.jsx` | `dangerouslySetInnerHTML` without `DOMPurify`/`sanitize` or `\u003c` JSON-LD escaping | Sanitize HTML with `isomorphic-dompurify` or escape JSON-LD |
| `F11-RAW-SQL-INTERPOLATION` | `.tsx/.jsx/.ts/.js` | `sql.raw(\`...${...}\`)` / `.execute(\`...${...}\`)` string interpolation | Use parameterized Drizzle query builders |
| `F12-SERVER-ACTION-NO-AUTH-OR-ZOD` | `"use server"` files | Server Actions missing Zod validation or auth/RBAC guard (`// mobrain-public-action:` for public forms) | Enforce `requireSession()`/`requireAdmin()` + Zod `safeParse()` |
| `F13-UNPROTECTED-API-ROUTE` | `app/**/route.{ts,js}` | Mutating `POST`/`PUT`/`PATCH`/`DELETE` handler missing Zod validation or auth/RBAC guard (`// mobrain-public-route:` for signed webhooks) | Enforce Zod validation + server-side auth/RBAC inside handler |
| `F14-OPEN-REDIRECT` | `.tsx/.jsx/.ts/.js` | User-supplied `next`/`callbackUrl`/`returnUrl`/`redirectTo` passed to `redirect()` or `NextResponse.redirect()` without `isSafeRelativePath()` | Validate redirect targets with `isSafeRelativePath()` before redirecting |
| `F15-DAL-MISSING-SERVER-ONLY` | `dal/**/*.{ts,js}` | Database DAL file touching `db`/`drizzle` without `import "server-only";` | Place `import "server-only";` on line 1 of every `dal/` repository |

### Tier 2: `REFLEX` Rules (Exit `1` with `--strict` — Suppressible Only with Reason)

| Rule ID | Target | What It Catches | Better Craft |
| :--- | :--- | :--- | :--- |
| `R01-EYEBROW-PILL` | Code/CSS | `uppercase` + `tracking-widest`/`tracking-[0.1..0.3]` + `rounded-full` pill | Remove cliché pill; lead with clear typography |
| `R02-PURPLE-BLUE-GRADIENT` | Code/CSS | `from-indigo|purple|violet-*` paired with `to-blue|cyan|pink|purple-*` | Use intentional `DESIGN.md` canvas & accent |
| `R03-GRADIENT-TEXT-HEADING` | Code/CSS | `bg-clip-text` + `text-transparent` | Solid high-contrast ink |
| `R04-SECOND-ORDER-SLOP` | `.tsx/.jsx` | Decorative `01`, `02`, `03` sequence cluster in one component/page | Remove ornamental card numbers |
| `R05-GENERIC-AI-COPY` | `.tsx/.jsx` | EN/AR AI clichés (`Elevate your`, `Seamless experience`, `Supercharge your`, `نرتقي بأعمالك`, `نحو مستقبل مشرق`, `تجربة استثنائية لا مثيل لها`, `حلول مبتكرة بلا حدود`) | Specific outcome-driven bilingual copy |
| `R06-RTL-PHYSICAL-CLASSES` | `.tsx/.jsx` | `ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`, `text-left`, `text-right`, `rounded-l/r-`, `border-l/r-` | Logical `ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end` |
| `R07-DASHBOARD-INLINE-FORM` | Admin `page.tsx` | `<form>` inside list page without `Dialog` or `Sheet` (excludes `settings`, `seo`, `edit`, `new`) | Move CRUD forms into `Dialog` / `Sheet` |
| `R08-DASHBOARD-RAW-TABLE` | Admin files | Raw `<table>` without `@tanstack/react-table` / `DataTable` | Use reusable TanStack `DataTable` + `nuqs` |
| `R09-UNTOUCHED-INTER-FONT` | Public `layout.tsx` | Starter/default fonts (`Inter`, `Geist`, `Geist_Mono`, `Roboto`, `Open_Sans`) or zero `next/font` imports in root layout | Ban default faces; pair bespoke AR+EN Display & Body fonts via `next/font` |
| `R10-LENIS-SMOOTH-SCROLL-CONFLICT` | Project CSS + JS | `scroll-behavior: smooth` in CSS while `lenis` is imported | Set `html { scroll-behavior: auto; }` |
| `R11-LAYOUT-THRASH-ANIMATION` | `.tsx/.jsx/.ts/.js` | Animating `top/left/right/bottom/width/height` in Motion or GSAP | Animate GPU `x/y/scale/clipPath` instead |
| `R12-ANIMATE-BLUR-FILTER` | `.tsx/.jsx/.ts/.js` | Animating `filter: blur(...)` in Motion or GSAP | Use static glow layers + `opacity`/`transform` |
| `R13-TRANSITION-ALL-SLOP` | `.tsx/.jsx` | `transition-all` watching every CSS property | Specify `transition-transform` / `transition-colors` / `transition-opacity` |
| `R14-RAF-OR-LENIS-NO-CLEANUP` | `.tsx/.jsx/.ts/.js` | `requestAnimationFrame` without `cancelAnimationFrame` or `new Lenis()` without `.destroy()` | Always clean up on unmount |
| `R15-STATE-IN-HIGH-FREQ-LISTENER` | `.tsx/.jsx/.ts/.js` | React `setState` inside `mousemove`/`pointermove` | Use `useMotionValue`, `gsap.quickTo`, or CSS variables |
| `R16-CLIENT-PAGE-BLOAT` | Public `page.tsx` | `"use client"` at top of public Next.js page | Keep `page.tsx` Server Component; move animations to client islands |
| `R17-RTL-DIRECTIONAL-ICON` | `.tsx/.jsx` (RTL/EN projects) | Directional arrows (`ArrowRight`, `CaretRight`, etc.) lacking `rtl:rotate-180`, OR symmetrical icons (`Check`, `Clock`) mistakenly rotated | Mirror only directional icons (`rtl:rotate-180`); keep symmetrical icons unflipped |
| `R18-STALE-HTML-DIR-SYNC` | Bilingual `[locale]` `app/layout.*` | Root layout sets `<html dir=...>` without client `document.documentElement.dir` sync | Update `document.documentElement.dir` + `.lang` in client navbar on locale change |
| `R19-ARABIC-TIGHT-TYPOGRAPHY` | RTL/Arabic `.tsx/.jsx` | Unprefixed `leading-none`/`leading-tight`/`leading-[1.0..1.29]` on headings OR negative `tracking-tight` in Arabic/RTL | Use airy Arabic rhythm (`leading-[1.36–1.45]`) and scope tight spacing to `ltr:` only |
| `R20-UNOPTIMIZED-CANVAS-OR-WEBGL` | `.tsx/.jsx/.ts/.js` | Animated `<canvas>` / WebGL `requestAnimationFrame` missing DPR cap (`Math.min(dpr, 1.5)`) or `IntersectionObserver` / `visibilitychange` pause | Enforce DPR cap + offscreen/hidden tab pause per `mo-design-signature` |
| `R21-PAINT-THRASH-EFFECTS` | `.css/.tsx/.jsx` | Animated `@property` gradient loops, `<section>`/`<main>` `onPointerMove` CSS-var mutations, or `>= 2` stacked `backdrop-blur-*` Hero surfaces | Use zero-paint optical `.border-beam`, `rAF translate3d` orbs, single active Hero `<Image>`, & matte fills |
| `R22-LENIS-MISSING-ROUTE-SCROLL-RESET` | `(site)/` Lenis shell | `new Lenis()` / `<ReactLenis>` mounted without `usePathname()` scroll-to-top reset (`scrollTo(0)`) | Add `<RouteScrollReset />` (`lenis.scrollTo(0, { immediate: true, force: true })` + `window.scrollTo`) preserving `#hash` anchors |
| `R23-ANALYTICS-ADMIN-OR-PII` | `.tsx/.jsx/.ts/.js` | Analytics scripts/calls (`GoogleAnalytics`, `gtag`, `fbq`, `clarity`) mounted in `/admin`, OR PII keys (`email`/`phone`/`password`/`streetAddress`) inside analytics event payloads | Load analytics exclusively on `(site)/` and pass anonymized enum attributes only |
| `R24-DAL-WIDE-USER-SELECT` | `.tsx/.jsx/.ts/.js` | Bare `db.select().from(users/accounts)` risking credential/token exposure | Pass explicit column DTO projection `.select({ id, name, email, role })` |

### Tier 3: `FINISH` Checks (Informational Craft Polish)

| Rule ID | Target | What It Catches | Recommended Fix |
| :--- | :--- | :--- | :--- |
| `P01-RAW-IMG-TAG` | `.tsx/.jsx` | Raw `<img>` tag | Use `next/image` with explicit dimensions/sizes |
| `P02-MISSING-ALT` | `.tsx/.jsx` | `<img>` or `<Image>` lacking `alt=` | Add descriptive `alt` (or `alt=""` if decorative) |
| `P03-MISSING-REDUCED-MOTION` | `.tsx/.jsx` | `animate-bounce` / `animate-pulse` without `motion-reduce:` | Guard motion with `motion-reduce:animate-none` |
| `P04-ANIMATION-MISSING-REDUCED-MOTION` | `.tsx/.jsx/.ts/.js` | Importing `gsap` or `lenis` without `prefers-reduced-motion` / `useReducedMotion` | Disable or simplify motion when reduced motion is preferred |
| `P05-FULL-MOTION-IMPORT` | `.tsx/.jsx/.ts/.js` | Importing full `motion` without `LazyMotion` | Wrap with `<LazyMotion features={domAnimation} strict>` + `m.*` (~4.6 KB) |
| `P06-NO-BESPOKE-VISUAL-ASSETS` | `public/` + JSX | Only starter SVGs in `public/` and zero custom imagery | Generate studio visuals in `public/images/` or use real photography |
| `P07-MOTION-INSTALLED-BUT-STATIC` | `package.json` + `(site)/` | `motion`/`gsap` installed without active `whileInView` / `useScroll` / `ScrollTrigger` | Author real scroll & hover choreography instead of dead runtime imports |
| `P08-HERO-NOT-FULL-VIEWPORT` | Public homepage / Hero | Hero lacks full-viewport height (`min-h-[100svh]` / `min-h-screen`), leaking section #2 above fold | Enforce `min-h-[100svh]` container so Hero + docked proof strip fills initial screen cleanly |
| `P09-MISSING-DISPLAY-BODY-FONT-PAIRING` | Public root `layout.tsx` | Fewer than 2 distinct bespoke non-default fonts in root layout | Pair separate Display + Body `next/font` faces (and AR+EN pairs on bilingual sites) |
| `P10-HOVER-TRANSITION-HYGIENE` | Interactive `<button>` / `<a>` / `<Link>` | Visual `hover:` state missing `transition-*` (`0ms` snap) OR paired with sluggish `duration-500+` (`>=500ms`) | Pair `transition-colors`/`transition-transform` with crisp `duration-200 ease-out` (`200–250ms`) |
| `P11-PERSISTENT-CLIPPATH-CROP` | `.tsx/.jsx` | Settled `clipPath: "inset(0 ...)"` without resetting `clipPath: "none"` (slices serif/Arabic descenders & shaves card borders) | Animate `opacity` + `y` instead, or reset `clipPath: "none"` on completion |
| `P12-MISSING-SIGNATURE-INTERACTIVE-CRAFT` | Multi-section public site | Public site (`>= 3` `<section>`s) using static cards with `< 2` signature 60fps interaction techniques | Pair `>= 3` signature primitives (`BorderBeam`, `SpecularCard`, `CompareScrubber`, `ExpandingAccordionGallery`, `TracingSpineTimeline`, `MorphingPillTabs`) via `mo-design-signature` |
| `P13-STATIC-HERO-STAGE` | Multi-section public Hero | Static wallpaper photo/text Hero with zero interactive scene/atmosphere switch, cursor light, parallax, or GPU stage | Adopt a Living Hero (`LH1`–`LH5`) in `mo-design-signature/references/living-hero-choreography.md` |

---

## Inline Overrides (Reflex & Finish Only)

When a `Reflex` rule has a valid design justification, document it explicitly:
```tsx
// mobrain-ignore: R01 intentionally pill-styled tag badge matching client brand guide
<span className="uppercase tracking-widest rounded-full px-3 py-1">Archive</span>
```
`Floor` rules (`F01`–`F15`) **ignore** `mobrain-ignore:` directives by design.

---

## CI Integration Example

```yaml
- name: MoBrain Quality Gate
  run: npx mobrain lint . --strict
```
