# Mechanical Lint Rules Reference (`mobrain-lint.mjs`)

`mobrain-lint.mjs` enforces MoBrain standards mechanically across `.tsx`, `.jsx`, `.ts`, `.js`, and `.css` files (automatically skipping `node_modules`, `.next`, `dist`, `.git`, `*.d.ts`, `*.test.*`, and `*.spec.*`). Comments are stripped before matching while preserving line numbers and URL literals.

---

## Exit Codes

| Exit Code | Meaning |
| :---: | :--- |
| `0` | Clean pass (or only `Reflex`/`Finish` findings when `--strict` is NOT set) |
| `1` | One or more `Reflex` findings detected while running with `--strict` |
| `2` | One or more `Floor` violations detected (never ship!) |

---

## Complete Rules Catalog (21 Rules)

### Tier 1: `FLOOR` Rules (Exit `2` — Cannot Be Ignored with `mobrain-ignore`)

| Rule ID | Target | What It Catches | Required Fix |
| :--- | :--- | :--- | :--- |
| `F01-NO-UI-EMOJI` | `.tsx/.jsx` | Unicode emojis (`\p{Extended_Pictographic}`, excluding `©`/`®`/`™`) in JSX/UI strings | Replace with `@phosphor-icons/react` |
| `F02-NO-BROWSER-DIALOG` | `.tsx/.jsx/.ts/.js` | `window.alert(`, `window.confirm(`, `window.prompt(` or bare calls | Use `Sonner` toasts and shadcn `AlertDialog` |
| `F03-NO-CLICHE-SPARKLES` | `.tsx/.jsx/.ts/.js` | Importing or rendering `Sparkles`, `Wand2`, `WandSparkles` | Pick domain-meaningful Phosphor icons |
| `F04-ICON-LIBRARY-DRIFT` | `.tsx/.jsx/.ts/.js` | Importing `lucide-react` | Standardize on `@phosphor-icons/react` |
| `F05-SEO-MISSING-ESSENTIALS` | Next.js `app/` | Missing `sitemap.ts`, `robots.ts`, or `metadata`/`generateMetadata` in root layout | Ship dynamic `sitemap.ts`, `robots.ts`, & metadata |
| `F06-SINGLE-H1` | `.tsx/.jsx` | Multiple `<h1>` elements inside a single page/component | Keep strictly one `<h1>` per page |

### Tier 2: `REFLEX` Rules (Exit `1` with `--strict` — Suppressible Only with Reason)

| Rule ID | Target | What It Catches | Better Craft |
| :--- | :--- | :--- | :--- |
| `R01-EYEBROW-PILL` | Code/CSS | `uppercase` + `tracking-widest`/`tracking-[0.1..0.3]` + `rounded-full` pill | Remove cliché pill; lead with clear typography |
| `R02-PURPLE-BLUE-GRADIENT` | Code/CSS | `from-indigo|purple|violet-*` paired with `to-blue|cyan|pink|purple-*` | Use intentional `DESIGN.md` canvas & accent |
| `R03-GRADIENT-TEXT-HEADING` | Code/CSS | `bg-clip-text` + `text-transparent` | Solid high-contrast ink |
| `R04-SECOND-ORDER-SLOP` | `.tsx/.jsx` | Decorative `01`, `02`, `03` sequence cluster in one component/page | Remove ornamental card numbers |
| `R05-GENERIC-AI-COPY` | `.tsx/.jsx` | Clichés (`Elevate your`, `Seamless experience`, `Supercharge your`, `Trusted by 10,000+`) | Specific outcome-driven copy |
| `R06-RTL-PHYSICAL-CLASSES` | `.tsx/.jsx` | `ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`, `text-left`, `text-right`, `rounded-l/r-`, `border-l/r-` | Logical `ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end` |
| `R07-DASHBOARD-INLINE-FORM` | Admin `page.tsx` | `<form>` inside list page without `Dialog` or `Sheet` (excludes `settings`, `seo`, `edit`, `new`) | Move CRUD forms into `Dialog` / `Sheet` |
| `R08-DASHBOARD-RAW-TABLE` | Admin files | Raw `<table>` without `@tanstack/react-table` / `DataTable` | Use reusable TanStack `DataTable` + `nuqs` |
| `R09-UNTOUCHED-INTER-FONT` | Public `layout.tsx` | `Inter` imported as sole font from `next/font/google` | Pair Arabic + Display/Body fonts |
| `R10-LENIS-SMOOTH-SCROLL-CONFLICT` | Project CSS + JS | `scroll-behavior: smooth` in CSS while `lenis` is imported | Set `html { scroll-behavior: auto; }` |
| `R11-LAYOUT-THRASH-ANIMATION` | `.tsx/.jsx/.ts/.js` | Animating `top/left/right/bottom/width/height` in Motion or GSAP | Animate GPU `x/y/scale/clipPath` instead |

### Tier 3: `FINISH` Checks (Informational Craft Polish)

| Rule ID | Target | What It Catches | Recommended Fix |
| :--- | :--- | :--- | :--- |
| `P01-RAW-IMG-TAG` | `.tsx/.jsx` | Raw `<img>` tag | Use `next/image` with explicit dimensions/sizes |
| `P02-MISSING-ALT` | `.tsx/.jsx` | `<img>` or `<Image>` lacking `alt=` | Add descriptive `alt` (or `alt=""` if decorative) |
| `P03-MISSING-REDUCED-MOTION` | `.tsx/.jsx` | `animate-bounce` / `animate-pulse` without `motion-reduce:` | Guard motion with `motion-reduce:animate-none` |
| `P04-ANIMATION-MISSING-REDUCED-MOTION` | `.tsx/.jsx/.ts/.js` | Importing `gsap` or `lenis` without `prefers-reduced-motion` / `useReducedMotion` | Disable or simplify motion when reduced motion is preferred |

---

## Inline Overrides (Reflex & Finish Only)

When a `Reflex` rule has a valid design justification, document it explicitly:
```tsx
// mobrain-ignore: R01 intentionally pill-styled tag badge matching client brand guide
<span className="uppercase tracking-widest rounded-full px-3 py-1">Archive</span>
```
`Floor` rules (`F01`–`F06`) **ignore** `mobrain-ignore:` directives by design.

---

## CI Integration Example

```yaml
- name: MoBrain Quality Gate
  run: npx mobrain lint . --strict
```
