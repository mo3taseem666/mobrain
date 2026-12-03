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

## 3. Directional Icons, Client `<html dir>` Sync & Arabic Polish

### A. Root `<html dir>` / `<html lang>` Sync Law (`R18-STALE-HTML-DIR-SYNC`)
When using `next-intl` or Next.js App Router `[locale]` segments, `app/layout.tsx` does **NOT** remount during client-side `<Link>` transitions between `/ar` and `/en`. Because Tailwind v4 compiles `rtl:*` as `[dir="rtl"] *`, leaving stale `<html dir="rtl">` inside `document.documentElement` will keep flipping English arrows backwards (`←` next to LTR English text)!
Always sync the root element inside `SiteNavbar` (or a small client locale observer):
```tsx
useEffect(() => {
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
}, [locale]);
```

### B. Strict Directional vs. Symmetrical Icon Matrix (`R17-RTL-DIRECTIONAL-ICON`)
- **Semantic Icon Base**: Always author UI with logical forward = `ArrowRight` / `CaretRight` and logical back = `ArrowLeft` / `CaretLeft` (then flip with `rtl:rotate-180` so both LTR and RTL point accurately!). Also mirror hover nudges identically: `group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5`.
- **MUST Mirror (`rtl:rotate-180`)**:
  - `ArrowRight`, `ArrowLeft`, `CaretRight`, `CaretLeft`, `CaretDoubleRight`, `CaretDoubleLeft`, `ArrowBendUpRight`, `ArrowBendUpLeft`, `SignIn`, `SignOut`, `PaperPlaneRight`
- **NEVER Mirror (`NO rtl:rotate-180`)**:
  - Symmetrical / fixed-orientation icons: `Check`, `CheckCircle`, `ShieldCheck`, `Clock`, `MagnifyingGlass`, `Plus`, `X`, `GlobeSimple`, `Calculator`, `Trash`, `PencilSimple`, `Sparkles`-banned alternatives, and logos.
- **Arabic Vertical Line-Height & Tracking (`R19-ARABIC-TIGHT-TYPOGRAPHY`)**:
  - **NEVER apply tight Latin leading (`leading-none`, `leading-tight`, `leading-[1.0]..leading-[1.29]`) directly to Arabic headings**—Arabic ascenders, hamzas (`أ/إ`), and shaddas (`ّ`) collide vertically with the descenders (`ع/ق/ي/م`) of the line above!
  - Always set Arabic heading line-height cleanly (`H1`: `leading-[1.35–1.4]`, `H2`: `leading-[1.4–1.45]`, `H3`: `leading-[1.45–1.5]`, Body: `1.75–1.85`) and isolate tight Latin rhythm behind `ltr:` (`ltr:leading-[1.15–1.20]` minimum on calligraphic serifs like Cormorant/Fraunces so `g`/`y`/`p` descenders never clip; sans-serif geometric displays can use `1.08–1.15`; `ltr:tracking-[-0.025em]`).
  - **NEVER apply unprefixed negative `letter-spacing` (`tracking-tight`, `tracking-tighter`, `tracking-[-...]`) to Arabic text**—it breaks cursive glyph connections! Scope tight tracking strictly with `ltr:` (`ltr:tracking-tight`).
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
- **Arabic-Safe Text Reveals**: NEVER split Arabic headlines into character spans (`split("")`). Always animate whole lines or card groups cleanly using GPU `opacity + transform (y)` (`P11` — avoid leaving persistent `clip-path: inset(0%)` on text headings or rounded bordered cards, which slices tall descenders and subpixel borders).
