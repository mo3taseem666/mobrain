# Arabic, English & RTL-First Typography & CSS Guide

MoBrain enforces **RTL-First / Bilingual-Ready** implementation so Arabic (`ar`), English (`en`), and bilingual Next.js sites never break layout, alignment, or typography.

---

## 1. Curated AR + EN Google Font Pairings (`next/font/google`)

Never use default/starter template fonts (`Geist`, `Geist_Mono`, `Inter`, `Roboto`, `Open_Sans`, `Arial`, `Tahoma`, `system-ui`) on public websites (`R09`), and never leave Display headlines (`h1–h3`) and Body copy using the same plain face (`P09`). Load distinct bespoke **Display + Body** pairs for **both Arabic and English**:

| Direction | Arabic Display (`h1–h3`) | Arabic Body | English Display (`h1–h3`) | English Body | Visual Voice |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Studio Control** | `Alexandria` (`600, 700, 800`) | `Readex_Pro` (`400–700`) | `Bricolage_Grotesque` (`600–800`) | `Outfit` (`400–700`) | Architectural character with crisp UI contrast |
| **Bold Agency** | `Cairo` (`600, 700, 800`) | `Tajawal` (`400, 500, 700`) | `Syne` (`600, 700, 800`) | `DM_Sans` (`400, 500, 700`) | Confident creative headlines + airy body |
| **Luxury Minimal** | `Marhey` or `Alexandria` | `IBM_Plex_Sans_Arabic` (`400–600`) | `Cormorant_Garamond` or `Fraunces` | `Plus_Jakarta_Sans` (`400–600`) | Editorial luxury contrast + legible copy |

### Wiring Example (`app/layout.tsx`)

```tsx
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";

const fontArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ar",
  display: "swap",
});

const fontLatin = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-en",
  display: "swap",
});

// Apply on <html>:
// <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${fontArabic.variable} ${fontLatin.variable}`}>
```

In `globals.css` (Tailwind v4 `@theme inline`):
```css
@theme inline {
  --font-sans: var(--font-ar), var(--font-en), system-ui, sans-serif;
}
```

---

## 2. Mandatory Tailwind Logical Properties (`R06-RTL-PHYSICAL-CLASSES`)

Never use physical left/right utilities in TSX/JSX. Always use logical equivalents so LTR and RTL mirror automatically:

| Forbidden Physical Class | Required Logical Equivalent |
| :--- | :--- |
| `ml-*` / `mr-*` | `ms-*` / `me-*` |
| `pl-*` / `pr-*` | `ps-*` / `pe-*` |
| `left-*` / `right-*` | `start-*` / `end-*` |
| `text-left` / `text-right` | `text-start` / `text-end` |
| `rounded-l-*` / `rounded-r-*` | `rounded-s-*` / `rounded-e-*` |
| `border-l-*` / `border-r-*` | `border-s-*` / `border-e-*` |
| `translate-x-*` on directional slides | Use `rtl:` / `ltr:` variants or CSS logical transforms |

---

## 3. Directional Icons & Arabic Typographic Polish

- **Flip Directional Phosphor Icons in RTL**: Add `className="rtl:rotate-180"` to directional arrows (`ArrowRight`, `CaretRight`, `ArrowBendUpRight`), breadcrumbs separators, and back/next pagination icons.
- **Do NOT Flip Symmetrical/Semantic Icons**: Checkmarks (`Check`), search (`MagnifyingGlass`), clocks, or brand marks stay unflipped.
- **Line-Height & Tracking for Arabic**:
  - **NEVER apply negative `letter-spacing` (`tracking-tight`) to Arabic text**—it breaks cursive glyph connections! Keep `tracking-normal` (`0`) for Arabic and apply tight tracking only on `ltr:` (`ltr:tracking-tight`).
  - Give Arabic body text slightly taller line height (`leading-relaxed` / `1.65–1.8`) so diacritics and ascenders breathe cleanly.
- **Numbers & Codes**: Use `dir="ltr"` with `tabular-nums` on phone numbers, prices, API keys, slugs, and Google Analytics / GSC IDs inside RTL layouts so digits never reverse awkwardly.

---

## 4. Advanced Arabic Display, Outline & Motion Craft

- **Global Arabic Typographic Reset**: On Arabic containers (`.arabic-site` or `[dir="rtl"]`), enforce `letter-spacing: 0; text-transform: none;` so connected letters never break or clip.
- **Outlined Arabic Display Headlines (`paint-order`)**: Standard `-webkit-text-stroke` with `color: transparent` causes ugly overlapping glyph joints on cursive Arabic characters. Fix it cleanly with:
  ```css
  [dir="rtl"] .display-outline {
    color: var(--paper); /* match background surface */
    -webkit-text-stroke: 1.5px var(--ink);
    paint-order: stroke fill;
  }
  ```
- **BiDi Isolation for Mixed Metadata**: Wrap coordinates, timestamps, email addresses, and phone numbers inside `<bdi>` or `dir="ltr" style={{ unicodeBidi: "isolate" }}` (and enforce `text-align: start` inside RTL forms/lists).
- **Horizontal Stack Tickers & Code Blocks**: Keep horizontal tech-stack marquees (`direction: ltr`) and `<pre><code>` blocks (`direction: ltr; text-align: left`) strictly LTR inside Arabic articles.
- **Arabic-Safe Text Reveals**: NEVER split Arabic headlines into character spans (`split("")`). Always animate whole lines or masked wrappers using `overflow: hidden` + `clip-path: inset(0 0 100% 0)` -> `inset(0 0 0% 0)`.
