# Live Browser Visual & Functional Audit Rubric

Execute these checks on the live running application (`375px`, `768px`, `1280px`, `1440px`, plus RTL if bilingual).

---

## 1. Layout & Anti-Slop Visual Check (Public Site)
- [ ] **Zero Horizontal Overflow**: `document.documentElement.scrollWidth <= window.innerWidth` at every viewport width.
- [ ] **Hero Silhouette Test**: At `1440x900`, the Hero + Navbar immediately identify the product's domain rather than looking like a centered 3-card template.
- [ ] **Typography Loaded**: `document.fonts.status === "loaded"` and computed `font-family` matches `DESIGN.md` (both Arabic and Latin faces!).
- [ ] **No Visual AI Tells**: No eyebrow pills, no gradient text headings, no `01/02/03` decorative stamps, no emojis, no gray placeholder boxes.
- [ ] **Image Integrity**: Every `<img>` has `naturalWidth > 0`, valid `alt` text, and sharp aspect ratio without distortion.

## 2. Navbar & Multi-Page Flow Check
- [ ] Click every top-level Navbar link and dropdown item -> verifies real routes load with HTTP 200 and distinct content.
- [ ] Resize to `768px` and `1024px` -> top-level nav links stay single-row without awkward 2-line wrapping.
- [ ] On `375px`: open mobile menu drawer -> verify body scroll locks -> press `Escape` -> drawer closes and focus returns to trigger -> reopen and click a route link -> drawer auto-closes on navigation.
- [ ] In RTL (`dir="rtl"`): verify menu alignment, drawer direction, and flipped `rtl:rotate-180` arrows.

## 3. Admin Dashboard UX Check (`/admin`)
- [ ] **Sidebar Routes**: Every section (`/admin/posts`, `/admin/users`, `/admin/seo`, `/admin/seo/redirects`, `/admin/settings`) opens its own dedicated route.
- [ ] **DataTable & Pagination**: Search `?q=`, change page size (`10 -> 20`), click Next Page -> URL updates via `nuqs` and rows update cleanly.
- [ ] **Row Actions & Modals**:
  - Click `View` -> read-only Sheet/Dialog renders full details.
  - Click `Edit` -> Dialog opens prefilled with record values; submit shows pending spinner, closes modal, refreshes table, and pops `Sonner` toast.
  - Click `Delete` -> `AlertDialog` opens naming the record (never browser `confirm()`).
- [ ] **SEO Panel (`/admin/seo`)**: Saving a GSC verification code updates `<meta name="google-site-verification">` on the public site; SERP Preview updates live as title/description change.

## 4. Console & Network Cleanliness
- [ ] Zero uncaught JavaScript errors, hydration mismatch warnings, or failed `4xx/5xx` API requests in DevTools Console/Network.
