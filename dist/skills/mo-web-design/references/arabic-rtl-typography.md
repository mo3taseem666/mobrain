# Arabic, English & RTL-First Typography & CSS Guide

MoBrain enforces **RTL-First / Bilingual-Ready** implementation so Arabic (`ar`), English (`en`), and bilingual Next.js sites never break layout, alignment, or typography.

---

## 1. Curated AR + EN Google Font Pairings (`next/font/google`)

Never leave Arabic falling back to `Arial` or `Tahoma` while English uses a modern display face. Choose one intentional pairing in `DESIGN.md`:

| Pairing | Arabic Font | English Font | Visual Voice |
| :--- | :--- | :--- | :--- |
| **Editorial Studio** | `IBM_Plex_Sans_Arabic` (400, 500, 600, 700) | `Plus_Jakarta_Sans` | Crisp, architectural, balanced across Arabic & Latin |
| **Modern SaaS** | `Readex_Pro` (400, 500, 600, 700) | `Instrument_Sans` | Tight UI legibility, geometric precision for apps & SaaS |
| **Bold Brand** | `Alexandria` (400, 600, 700, 800) | `Outfit` | Confident display headlines with clean modern geometry |
| **Warm Minimal** | `Tajawal` (400, 500, 700) | `DM_Sans` | Friendly, open counters for consumer & lifestyle brands |
| **Expressive Display** | `Cairo` (500, 700, 800) | `Bricolage_Grotesque` | High-character headings for bold creative websites |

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
