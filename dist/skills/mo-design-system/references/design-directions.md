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

## Motion Profile Pairing Table (Coordinate with `mo-design-motion`)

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

---

## Visual Gravity & Hero Density Contract (Anti-Wireframe Standard)

Enforce these tangible thresholds across all bespoke public websites (`(site)/`):
- **Monumental Typographic Contrast**: Desktop `H1` between `52px–76px` (`clamp(2.75rem, 5.2vw, 4.75rem)`), `H2` between `38px–56px` (`clamp(2.1rem, 3.8vw, 3.5rem)`), paired with airy `16px–18px` body copy. Never flatten section headings down to timid `24px–30px`.
- **De-Cluttered Hero Budget**: Keep Hero text to **4–9 punchy words** + **1 concise value paragraph** + **2 tactile CTAs** (pill buttons or crisp architectural frames with circular arrow badges), preserving **`>= 40%` open visual breathing room** and **max 2 border-nesting levels** inside any hero UI frame.
- **Mandatory Studio Visual Centerpiece (`public/images/`)**: When a client provides no photography or 3D renders, use `image-generator` (or verified photography / WebGL lighting stage) to generate bespoke studio artwork blended seamlessly into the Hero and showcase bands—never ship a text-and-borders-only page with an empty `public/` folder!
- **Editorial Polarity Drama**: Alternate atmospheric dark studio bands (hero / control showcase / footer) with calm high-contrast light bands rather than washing the entire site in one muted gray/beige tone.

---

## Reference-Beating Protocol (When the User Supplies a Reference URL)

Whenever a user says *"build an alternative to / something better than `<URL>`"*:
1. **Inspect & Screenshot First**: Open the live reference URL at `1440×900` and `390×844` BEFORE writing `DESIGN.md`. Note its lighting mood, polarity shifts, headline scale, navbar morph behavior, centerpiece artwork quality, AND its exact flaws (e.g., blurry static screenshots, cropped mobile heroes, uneven pricing height, broken modals).
2. **Match or Beat Its Production Value**: If the reference uses a dark studio-lit hero, bespoke 3D focal art, floating-to-sticky morph navbar, and bold scale, **never** downgrade your replacement into a flat beige text wireframe!
3. **Beat Its Weaknesses Explicitly**: Fix mobile artwork framing, replace blurry screenshots with crisp interactive React UI or sharp high-res artwork, and maintain continuous scroll choreography throughout every band.

---

## Tactile Surface & Optical Micro-Craft

Apply these studio-level finishing techniques whenever crafting light stone, warm minimal, or dark flagship layouts:
- **Optical Dark-Mode Weight Compensation**: Drop variable font weight ~40–50 units on dark surfaces (`560 -> 510/520`) so light ink never blooms aggressively against dark canvas fills.
- **Hairline-Ring Elevation (Ban Muddy Drop Shadows)**: Prefer crisp `1px` optical rings + whisper-soft ambient lift (`box-shadow: 0 4px 4px rgba(0,0,0,0.04), 0 0 0 1px rgba(0,0,0,0.08)` on light; `ring-1 ring-white/12` on dark) over cloudy `shadow-xl` boxes. Maintain disciplined nested radii (`28px / 24px / 18px / 8px`, plus progressive squircle `corner-shape` styling where crisp curves fit).
- **Warm-Hue Tinted Neutrals**: Shift gray surfaces slightly warm (`24°–36°` stone tint) or mineral cool rather than dead `#f5f5f5` neutral grays.
- **Adjacent Control Height Parity**: Controls sitting side-by-side in the same visual row (navbar language toggle + primary CTA pill, hero CTA pairs, active/inactive filter chips) MUST share identical fixed heights (`h-9` + `size-9` on mobile, `h-10` across desktop pills, matching `1px border` on active and inactive states so toggling never shifts height).
- **CSS `subgrid` Multi-Column Divider Alignment**: Whenever side-by-side cards or discipline columns contain internal horizontal `border-t` separators above footer links or deliverables lists, NEVER use independent `justify-between` flex columns across variable-length text/bullets (which creates stair-stepped horizontal dividers). Enforce shared track alignment via `md:grid-rows-[auto_auto]` + `grid md:row-span-2 md:grid-rows-subgrid` on columns, and add `h-full` to reveal wrappers inside card grids so every internal `border-t` hairline lands on the exact same Y-pixel (`<= 1px` drift).
- **Low-Alpha Optical Hairline Hover Borders**: NEVER jump neutral light-surface pills or cards to heavy high-saturation opaque accents (e.g., solid dark brown `hover:border-stone-bronze`) on hover. Step neutral ink alpha gently (`border-ink/10 -> hover:border-ink/24`) paired with subtle background fill shift on pills or whisper ambient elevation (`hover:shadow-[0_12px_28px_-14px_rgba(21,20,18,0.14)]`) on cards.
- **Calligraphic Serif & Arabic Descender Headroom**: Give calligraphic serif display faces (`Cormorant Garamond`, `Fraunces`, `Playfair Display`) at least `ltr:leading-[1.15–1.20]` so deep descenders (`g`, `y`, `p`, `j`) never touch lower lines or clip boxes, keep Arabic headings airy (`leading-[1.36–1.45]`), and avoid persistent `clip-path: inset(0%)` (`P11`).
- **Nested Pill-in-Pill Controls**: House an inset raised primary CTA pill inside a soft capsule (`[ Label  [Action Pill] ]`) for crisp header utilities and inline newsletter/trial forms.
- **Editorial Signature Setpieces**: Consider curved orbital media card arcs under centered editorial heroes, sticky-left / `1px`-hairline vertical numbered steppers (`1–6`) with tool-switcher tiles and copyable commands, masked split-line testimonial switchers paired with dimmed brand-logo strips, and giant hairline-outlined footer watermarks.
