# Live Browser Visual & Functional Audit Rubric

Execute these checks on the live running application (`375px`, `768px`, `1280px`, `1440px`, plus RTL if bilingual).

---

## 1. Layout & Anti-Slop Visual Check (Public Site)
- [ ] **Zero Horizontal Overflow**: `document.documentElement.scrollWidth <= window.innerWidth` at every viewport width.
- [ ] **Text-Clipping Integrity**: Inspect `range.getClientRects()` and settled wrapper styles across visible `h1, h2, h3, p, a, button, li` at `1920`, `1440`, `768`, and `390` (plus RTL): confirm zero clipped descenders (`g`/`y`/`p`), zero clipped subpixel card borders, `clipPath === "none"` on settled headings/cards (`P11`), and `lineHeight / fontSize >= 1.15` on calligraphic serifs (`>= 1.35` on Arabic display headings).
- [ ] **Adjacent Control Height Parity**: Measure side-by-side buttons/pills in Navbar, Hero CTAs, and Filter bars—confirm `0px` height mismatch (e.g. language switcher pill matches adjacent primary CTA height `40px === 40px` on desktop; `36px === 36px` on mobile).
- [ ] **Multi-Column Divider Alignment**: Inside every multi-column grid or card row (`DisciplinesBand`, pricing tiers, card footers), measure all internal `border-t` divider Y-coordinates and card heights—confirm `<= 1px` vertical variance (CSS `subgrid` / `h-full` wrappers prevent stair-stepped lines) and refined low-alpha optical hover borders.
- [ ] **Full-Viewport Hero Lock (`100svh`)**: Verify at `1440x900` and `1920x1080` (`y=0`) that Hero + optional docked proof strip fills the entire `100svh` viewport cleanly with **0px bleed** of the next section above the fold, and the Hero + Navbar immediately identify the product's domain.
- [ ] **Visual Gravity & Reference Comparison**: Verify bespoke studio artwork/photography (`public/images/`, `naturalWidth > 0`), desktop `H1 >= 52px` & `H2 >= 38px`, `>= 40%` hero breathing room (max 2 border-nesting levels, no `11px` box-inside-box clutter), atmospheric lighting/polarity contrast, and clear visual superiority over any user-provided reference URL & Taste Vault `0C` baseline.
- [ ] **Distinct Display + Body Fonts Loaded**: `document.fonts.status === "loaded"` and computed `fontFamily` on `h1`/`h2` differs cleanly from body `p` (`!= Geist/Inter/Roboto/Arial/Tahoma/system-ui`) across **both** Arabic (`/ar`) and English (`/en`), and multi-line Arabic display headings keep clean `lineHeight / fontSize >= 1.35` with zero ascender/shadda/descender vertical collisions (`R19`).
- [ ] **No Visual AI Tells**: No eyebrow pills, no gradient text headings, no `01/02/03` decorative stamps, no emojis, no gray placeholder boxes.
- [ ] **Image Integrity**: Every `<img>` has `naturalWidth > 0`, valid `alt` text, and sharp aspect ratio without distortion.

## 2. Motion, Lenis Scroll, Lighthouse & Performance Trace Gate
- [ ] **LCP & Splash Hygiene**: If a splash curtain exists, total intro completes `<= 1.6s`, sets `sessionStorage` so repeat visits skip, and never permanently hides SSR hero content.
- [ ] **Lighthouse & DevTools Trace**: Run `lighthouse_audit` + `performance_start_trace`/`performance_stop_trace` during scroll—verify `LCP < 1.5s`, `CLS < 0.05`, `INP < 100ms`, zero scroll Long Tasks `> 50ms`, and Lighthouse category scores `>= 90`.
- [ ] **Reduced Motion Emulation**: With `prefers-reduced-motion: reduce`, splash bypasses immediately, Lenis disables smoothly, and reveals render cleanly without hidden text.
- [ ] **60fps Scroll, Zero-Paint Living Hero (`P13`, `R21`), Signature Craft (`P12`), Full-Width Progress Bar & Canvas Guards (`R20`)**: Verify the Hero (`100svh`) feels alive rather than a static wallpaper (interactive chapter/atmosphere/workbench control tested live without layout jump, `1` active Hero `<img>` at idle, `0` `@property` gradient loops, `0` stacked Hero `backdrop-blur-*` panels, `0` `<section onPointerMove>` gradient repaints, steady ~60fps pointer sweeps), verify `>= 5` distinct non-repeating section archetypes and `>= 3` working interactive primitives (`mo-design-signature`), confirm any custom `<canvas>`/`WebGL` pauses offscreen via `IntersectionObserver` + caps DPR `<= 1.5` (`R20`), docked navbar hairline spans `100%` header width, hovers transition crisply (`200–250ms ease-out`, `P10`), and zero runtime Long Tasks `> 50ms`.

## 3. Navbar & Multi-Page Flow Check
- [ ] Click every top-level Navbar link and dropdown item -> verifies real routes load with HTTP 200 and distinct content.
- [ ] Resize to `768px` and `1024px` -> top-level nav links stay single-row without awkward 2-line wrapping.
- [ ] On `375px–390px`: open any utility popover -> confirm it stays within viewport bounds; open mobile menu drawer -> confirms utility popover auto-closes, Lenis pauses, body scroll locks -> press `Escape` -> drawer closes and focus returns -> reopen and click route -> auto-closes on navigation.
- [ ] In RTL (`dir="rtl"`): verify menu alignment, drawer direction, and directional `ArrowRight`/`CaretRight` orientation (`←` on `/ar`, `→` on `/en`).
- [ ] **Live Language-Toggle Click Check (Critical)**: Never verify bilingual sites solely via fresh full-page loads. Start on `/ar`, **click the Navbar language switcher (`English`) via client navigation without reloading**, then verify: (1) `document.documentElement.dir === "ltr"` and `lang === "en"`, and (2) computed `transform` on directional arrow SVGs is `"none"` (pointing `→`, NOT rotated `←`). Click back to `العربية` and confirm `dir === "rtl"` restores properly.
- [ ] **Multi-Page Route Scroll Reset (`R22`)**: Scroll down `>= 1200px` on a long page, navigate to another route via Navbar, Menu Drawer, or Footer `<Link>`, and confirm `window.scrollY === 0` after navigation (never stuck partway down the next page).

## 4. Admin Dashboard UX Check (`/admin`)
- [ ] **Sidebar Routes**: Every section (`/admin/posts`, `/admin/users`, `/admin/seo`, `/admin/seo/redirects`, `/admin/settings`) opens its own dedicated route (zero Lenis inertia on `/admin`).
- [ ] **DataTable & Pagination**: Search `?q=`, change page size (`10 -> 20`), click Next Page -> URL updates via `nuqs` and rows update cleanly.
- [ ] **Row Actions & Modals**:
  - Click `View` -> read-only Sheet/Dialog renders full details.
  - Click `Edit` -> Dialog opens prefilled with record values; submit shows pending spinner, closes modal, refreshes table, and pops `Sonner` toast.
  - Click `Delete` -> `AlertDialog` opens naming the record (never browser `confirm()`).
- [ ] **SEO Panel (`/admin/seo`)**: Saving a GSC verification code updates `<meta name="google-site-verification">` on the public site; SERP Preview updates live as title/description change.

## 5. Live Security & Header Verification
- [ ] **Response Headers**: `x-powered-by` is absent; `x-content-type-options: nosniff`, `x-frame-options: DENY` (or CSP `frame-ancestors`), and `referrer-policy` are present.
- [ ] **Auth Boundary**: Incognito request to `/admin` redirects cleanly to `/login`, and unauthenticated requests to admin API routes/Server Actions return `401`/`403` without leaking SQL/stack traces.
- [ ] **Safe Error Pages**: Invalid route hits branded `not-found.tsx`, and server exceptions render `error.tsx` without internals.

## 6. Console & Network Cleanliness
- [ ] Zero uncaught JavaScript errors, hydration mismatch warnings, CSP violations, or unexpected `4xx/5xx` requests in DevTools Console/Network.
