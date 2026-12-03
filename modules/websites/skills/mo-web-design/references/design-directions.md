# MoBrain Curated Design Directions & Hero-First Protocol

Choose **one** direction per project (or derive a **Dynamic Per-Client** direction) and lock it inside `DESIGN.md` before writing components.

---

## 1. Clean Editorial & Studio Craft
*Reference DNA: Stripe, Figma, Framer, Editorial Agencies*
- **Character**: Generous negative space, confident asymmetric typography, crisp `1px` architectural hairlines, high-resolution imagery or bespoke interactive canvases.
- **Hero Structure**: Oversized left/start-aligned headline (`clamp(2.75rem, 5.5vw, 5.25rem)`) paired with either an edge-bleed visual stage or an offset right/end editorial brief + single decisive CTA.
- **Color Strategy**: Crisp off-white or deep charcoal paper canvas (tinted neutral, never raw `#fff`/`#000` cliché pairings) + 1 sharp ink accent.
- **Best For**: Studios, agencies, consultancies, flagship corporate websites, publishing/content platforms.

## 2. Precision SaaS / Product-Led
*Reference DNA: Linear, Raycast, Resend, Cal.com, Clerk*
- **Character**: Ultra-crisp geometry, keyboard-first ergonomics, tight typographic hierarchy, real working product UI fragments instead of abstract illustrations.
- **Hero Structure**: Focused headline + crisp 1-sentence value proposition + primary action + an interactive or meticulously framed real UI preview anchored below or beside.
- **Color Strategy**: Tinted slate/zinc surfaces with disciplined elevation (`border` hairline hierarchy rather than heavy drop shadows), semantic signal colors reserved for live UI states.
- **Best For**: B2B SaaS, developer tools, analytics products, workflow platforms.

## 3. Warm Minimal & Luxury Brand
*Reference DNA: Apple, Airbnb, Aesop*
- **Character**: Calm pacing, tactile photography, generous vertical rhythm, restrained copy that lets product photography and craft lead.
- **Hero Structure**: Full-bleed photography or uncluttered studio composition with low-text overlay or clean split band; zero clutter or badge strips.
- **Color Strategy**: Warm stone, alabaster, deep espresso/obsidian inks (chosen intentionally to match photography tone—never generic orange/cream AI templates).
- **Best For**: Consumer brands, hospitality, real estate, architecture, wellness, boutique e-commerce.

## 4. Bold Interactive & Creative Agency
*Reference DNA: Awwwards Sites of the Day, Interactive Brand Launches*
- **Character**: Unapologetic scale contrast, intentional grid breaks, scroll-driven reveals (`prefers-reduced-motion` guarded), memorable visual anchor unique to the brand's story.
- **Hero Structure**: Strong conceptual focal piece (split reveal, oversized kinetic display type, or interactive showcase) with clear visual hierarchy.
- **Color Strategy**: High-contrast editorial palettes (e.g., deep forest/bone, cobalt/chalk, oxblood/ivory) grounded in the client's physical world.
- **Best For**: Launches, creative agencies, portfolios, events, standout brand experiences.

## 5. Swiss Architectural Editorial
*Reference DNA: moataseem.com, Swiss International Typographic Style*
- **Character**: Strict `0px` radii (`--radius: 0`), `1px` architectural grid columns (`25%` vertical hairlines), dramatic full-bleed section polarity shifts (Warm Paper `#f1eee6` -> Carbon Ink `#11110f` -> Signal Accent `#2349ff`), zero clutter.
- **Hero Structure**: Zero-veil instant LCP paint; stacked monumental solid + outlined (`-webkit-text-stroke` / `paint-order: stroke fill`) display typography; horizontal rule draw + split bottom brief & rectangular CTAs.
- **Color Strategy**: Paper/Ink dual theme + deliberate high-contrast signal accent (propagating into `mix-blend-mode: hue` artwork tinting).
- **Best For**: Personal portfolios, architectural/engineering studios, editorial publications, technical agencies.

## 6. Dynamic Per-Client Direction
When none of the schools above fits naturally:
1. Extract 3–5 physical/domain artifacts from the client's world (e.g., for logistics: container manifests, shipping routes, steel containers; for healthcare: calm clinical legibility, trust, clarity).
2. Derive one visual concept, one typographic pairing, one tinted surface scale, and one bespoke Hero composition specific to that client.
3. Document all choices in `DESIGN.md` so every route obeys the exact same system.

---

## Motion Profile Pairing Table (Coordinate with `mo-web-motion`)

| Design School | Default Motion Profile | Splash Mode | Primary Engine |
| :--- | :--- | :--- | :--- |
| **Swiss Architectural Editorial** | *Zero-Veil Editorial* | None (instant LCP + `1.2s` hairline draw) | `gsap` + `lenis` |
| **Clean Editorial & Studio Craft** | *Zero-Veil Editorial* | None (masked `clip-path` line reveals) | `gsap` + `lenis` |
| **Precision SaaS / Product-Led** | *Precision Tactile* | None (instant paint + interactive UI preview) | `motion/react` (+ optional `lenis`) |
| **Warm Minimal & Luxury Brand** | *Calm Minimal* | None (gentle slow image parallax & fades) | `motion/react` + `lenis` |
| **Bold Interactive & Creative Agency** | *Cinematic Studio* | Session-gated 10-column shutter (`<= 1.4s`) | `motion/react` or `gsap` + `lenis` |

---

## Hero-First Cold Review Rubric

Before building sections 2..N of any homepage:
1. Build and render **Navbar + Hero** alone at `1440px` and `375px` (and RTL if AR is enabled).
2. Run the **Silhouette Test**: If you blur out or block-fill the screenshot, could it belong to a specific product or does it look like every AI centered-3-card template?
3. Verify: Does the primary CTA and core value proposition read within 2 seconds above the fold without horizontal overflow or crowding?
4. Only after the Hero passes cold review, build the remaining pages and sections.
