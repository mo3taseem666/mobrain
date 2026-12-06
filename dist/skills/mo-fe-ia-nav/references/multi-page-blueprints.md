# Multi-Page Website Information Architecture Blueprints

Never collapse a full website into one scrolling page unless the user explicitly asks for a single-page landing page. Use these route maps as defaults tailored to `PRODUCT.md`.

---

## 1. Corporate / Company Website
- `/` — Overview, clear positioning, featured capabilities, selected case study, decisive inquiry path
- `/about` — Story, leadership/team, values backed by concrete evidence, certifications
- `/services` — Structured catalog of offerings with filtering or capability comparison
- `/services/[slug]` — Deep service page: scope, process, deliverables, FAQs, related cases, service-specific CTA
- `/projects` + `/projects/[slug]` — Real case studies (challenge -> approach -> measurable result)
- `/blog` + `/blog/[slug]` — CMS-managed editorial insights with categories & author bio
- `/contact` — Working Zod-validated inquiry form wired to DB + Admin `/admin/inquiries`, office details, map/hours
- `/privacy` & `/terms` — Clean legal pages (`robots` indexable or clearly structured)

## 2. SaaS / Software Product Website
- `/` — Product clarity, real interactive/framed UI showcase, workflow proof
- `/features` (or `/product/[slug]`) — Deep workflow breakdowns with real product screens
- `/pricing` — Clear plans, FAQ accordion, enterprise path (only if product has tiers)
- `/docs` or `/guides` — Searchable documentation/guides
- `/changelog` — Real product release history
- `/blog` + `/blog/[slug]` — Product & engineering articles
- `/contact` / `/demo` — Sales/demo booking
- `/login` / `/signup` — Auth entry points (never buried)
- `/privacy`, `/terms`

## 3. Creative Studio / Agency Website
- `/` — Editorial thesis + curated flagship work
- `/work` + `/work/[slug]` — Rich visual case studies with gallery & credits
- `/capabilities` — Disciplines, engagement models, deliverables
- `/studio` — Team, culture, recognition, clients
- `/journal` + `/journal/[slug]` — Long-form articles
- `/contact` — Project brief intake form

## 4. E-Commerce / Product Catalog (CMS-Managed)
- `/` — Seasonal hero, flagship collections, editorial highlights
- `/shop` or `/products` — URL-synced filters (`nuqs`: category, sort, price, search) + clean grid
- `/products/[slug]` — Gallery, specs, stock/availability, structured `Product` JSON-LD
- `/categories/[slug]` — Category landing page with SEO description
- `/about`, `/faq`, `/contact`, `/shipping-returns`, `/privacy`, `/terms`

---

## Cross-Page Quality Rules

1. **No Orphan Pages**: Every subpage must be reachable from Navbar, Footer, or contextual internal links, AND appear in `sitemap.ts`.
2. **Breadcrumbs on Depth >= 2**: Any `[slug]` detail page renders semantic `<nav aria-label="Breadcrumb">` paired with `BreadcrumbList` JSON-LD.
3. **Consistent Shell**: Public Navbar and Footer share exact tokens and links from `DESIGN.md`; only active state changes per route.
