# Anti-AI-Slop Catalog (First-Order & Second-Order Tells)

This catalog guards against both obvious 2024 AI templates (**First-Order**) and the newer "tasteful AI" escape defaults (**Second-Order**).

---

## First-Order AI Slop (Immediate Recognition)

| ID | Tell | Why It Fails | MoBrain Fix |
| :--- | :--- | :--- | :--- |
| `F01` | **Unicode Emojis in UI** (`🚀`, `✨`, `🔥`, `✅`) | Screams low-effort chatbot output and breaks typographic rhythm | Replace with `@phosphor-icons/react` (`duotone` or `bold`) sized cleanly to line-height |
| `F03` | **`Sparkles` / `Wand2` / `Rocket` Icons** | Overused AI cliché even when describing non-AI businesses | Pick domain-specific Phosphor icons (e.g., `Compass`, `Stack`, `Blueprint`, `Gauge`, `Receipt`) |
| `R01` | **Tracked All-Caps Eyebrow Pill** above every heading | Predictable SaaS template chrome (`uppercase tracking-widest rounded-full`) | Start cleanly with the headline itself, or use editorial metadata/breadcrumbs only where structurally meaningful |
| `R02` | **Purple / Indigo-to-Blue Gradients** | Default Tailwind/AI palette nobody intentionally chose | Build an intentional brand palette with tinted neutrals + 1 deliberate accent |
| `R03` | **`bg-clip-text` Gradient Headlines** | Reduces headline contrast and reads as generic 2024 AI | Use crisp, high-contrast solid ink on a well-contrasted canvas |
| `R09` | **Default / Starter-Only Fonts (`Inter`, `Geist`, `Roboto`, `system-ui`)** | Zero typographic voice; looks untouched from `create-next-app` | Ban `Geist`/`Inter`/`Roboto`/`Open Sans`/`Arial`/`Tahoma`; pair bespoke **Display + Body** AR & EN fonts (`arabic-rtl-typography.md`) |
| `R05` | **AI Marketing Buzzwords** | "Elevate your workflow", "Seamless", "Supercharge", "Revolutionize", "Trusted by 10,000+ teams" | Write concrete, specific copy naming real outcomes, numbers, and domain nouns |
| `L01` | **Centered Hero + 2 CTAs + 3 Icon Cards** | The single most repeated AI layout across the web | Use asymmetric editorial splits, full-bleed framing, anchored product UI, or bold typographic grids |
| `C01` | **Uniform `rounded-2xl shadow-lg` Cards on Everything** | Makes sections look like floating plastic boxes | Mix borderless editorial sections, crisp `1px` hairlines, full-bleed color bands, and restrained surface steps |

---

## Second-Order AI Slop ("Tasteful Escapes" That Became Cliché)

When told "don't look like AI", models repeatedly flee into these predictable clusters—treat unchosen uses as `R04` tells:

1. **Cream + Terracotta ("The Claude Look")**: Warm cream `#FAF7F2` background + burnt terracotta `#C96442` accent applied blindly regardless of industry.
2. **Near-Black + Acid Green / Cyan**: `#09090B` + `#84CC16` or `#22D3EE` cyber-template applied to unrelated consulting or B2B apps.
3. **Decorative `01 / 02 / 03` Step Numbers**: Monospace muted `01`, `02`, `03` badges stamped onto 3 cards that aren't even sequential steps.
4. **One Colored Word in Headline**: e.g., `"Build your `**`future`**` today"` with an italic or accent-colored token in every `<h1>` and `<h2>`.
5. **Fake macOS Window Dots**: Three red/yellow/green dots above random divs pretending to be screenshots.
6. **Card-Inside-Card Nesting**: Borders and rounded corners nested 3 levels deep.
7. **Icon-in-a-Tinted-Square Tile Above Every Subheading**: Rounded square `bg-primary/10 p-3` containing a 24px icon repeated 6 times down the page.
8. **Reflexive Glassmorphism & Floating Orbs**: `backdrop-blur` + blurred radial glow circles floating behind every hero.
9. **Stock Section Order**: Hero -> Logo strip -> 3-card features -> Big stats strip -> 3-tier pricing -> Generic CTA -> 4-column footer.

---

## Third-Order AI Slop (Sterile Wireframe / Box-Inside-Box Slop)

When agents over-correct against slop and gradients by removing all color drama, imagery, and scale contrast, sites turn into dead wireframes. **Reject these patterns immediately:**

1. **Zero Bespoke Visual Assets (`P06`)**: Shipping `public/` with only starter icons (`next.svg`, `vercel.svg`) and zero studio photography, custom 3D artwork, or rich interactive canvas scenes—leaving every section as flat text boxes.
2. **Sterile Stone/Beige `1px`-Box Monotony**: Repeating pale beige (`#F7F6F2` / `#FAF9F5`) + faint border boxes (`rounded-md border`) across 5+ sections with zero lighting depth or contrast polarity shifts.
3. **Wall-of-Text / Box-Inside-Box Hero**: Cramming 120+ words, `11px` micro-labels, 4 summary chips, and 4–5 nested bordered containers into the hero column or hero frame instead of one punchy focal point with `>= 40%` breathing room.
4. **Timid Scale & Short Sub-Viewport Heroes (`P08`)**: Hero smaller than `100svh` (leaking the second section above the desktop fold at `1440×900` or `1920×1080`), Hero `H1` under `48px` (`< 3rem`), or section `H2` stuck at `24–30px` instead of bold `42–72px` editorial scale.
5. **Installed-But-Dead Motion (`P07`) & Uniform Single-Font Layouts (`P09`)**: Adding `motion`/`gsap` with zero scroll choreography, or sharing one uniform font across Display headings and Body copy.

---

## Layout & Motion Hygiene

- **No Card-Grid Monotony**: Never place two consecutive sections using the same 3-column card grid.
- **No Unchecked Motion**: Avoid bounce/elastic easing, typing-effect headlines, count-up fake stats, and infinite auto-scrolling logo marquees. Prefer crisp `cubic-bezier(0.22, 1, 0.36, 1)` transitions and always wrap heavy animations in `motion-safe:` / `prefers-reduced-motion`.
- **Real Product Fragments**: When showing a dashboard or SaaS preview on a marketing site, render real typography, consistent numbers, and realistic UI components—never gray placeholder rectangles.
