# CMS SEO, GSC Verification & Redirects Schema (`/admin/seo`)

Use this Drizzle PostgreSQL schema and UI spec to make every website's SEO and Search Console setup 100% configurable from the Admin Dashboard.

---

## 1. Drizzle PostgreSQL Schema (`db/schema/seo.ts`)

```ts
import { pgTable, text, boolean, integer, timestamp, uuid } from "drizzle-orm/pg-core";

export const siteSeoSettings = pgTable("site_seo_settings", {
  id: uuid("id").defaultRandom().primaryKey(),
  siteName: text("site_name").notNull(),
  defaultTitle: text("default_title").notNull(),
  defaultDescription: text("default_description").notNull(),
  defaultOgImage: text("default_og_image"),
  // Search Console & Webmaster Verification Codes
  googleSiteVerification: text("google_site_verification"),
  bingSiteVerification: text("bing_site_verification"),
  // Analytics & Pixels (validated strictly with Zod regexes)
  ga4Id: text("ga4_id"),
  gtmId: text("gtm_id"),
  metaPixelId: text("meta_pixel_id"),
  clarityProjectId: text("clarity_project_id"),
  robotsPolicy: text("robots_policy").notNull().default("allow_all"), // allow_all | disallow_ai_training
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const pageSeoMeta = pgTable("page_seo_meta", {
  id: uuid("id").defaultRandom().primaryKey(),
  routePath: text("route_path").notNull().unique(), // e.g., "/", "/about", "/services"
  locale: text("locale").notNull().default("ar"),
  metaTitle: text("meta_title").notNull(),
  metaDescription: text("meta_description").notNull(),
  ogImage: text("og_image"),
  canonicalOverride: text("canonical_override"),
  noIndex: boolean("no_index").notNull().default(false),
  noFollow: boolean("no_follow").notNull().default(false),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const redirects = pgTable("redirects", {
  id: uuid("id").defaultRandom().primaryKey(),
  sourcePath: text("source_path").notNull().unique(), // normalized leading slash, no trailing slash
  destinationPath: text("destination_path").notNull(),
  statusCode: integer("status_code").notNull().default(301), // 301 | 302
  isActive: boolean("is_active").notNull().default(true),
  hits: integer("hits").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
```

---

## 2. Admin UI Architecture (`/admin/seo` & `/admin/seo/redirects`)

### A. `/admin/seo`
Organized with two clean sections (or sub-tabs inside `/admin/seo`, while Redirects gets its own sidebar link `/admin/seo/redirects`):
1. **GSC, Verification & Analytics Form**:
   - Input fields with copy-ready helper text showing **where to get the code** (e.g., GSC HTML Tag `content="..."` value or full meta tag auto-parsed to extract the token safely!).
   - Validated inputs for `GA4` (`G-XXXXXXXXXX`), `GTM` (`GTM-XXXXXXX`), `Meta Pixel`, and `Clarity`.
   - Quick links/status indicators for `/sitemap.xml` and `/robots.txt` (with one-click copy URL for submitting in Google Search Console).
2. **Static & Core Pages SEO DataTable**:
   - Lists `/`, `/about`, `/services`, `/contact`, etc. with `Edit SEO` Modal/Sheet containing:
     - **Meta Title** + live length bar (`50–60 chars` optimal)
     - **Meta Description** + live length bar (`140–160 chars` optimal)
     - **Google SERP Live Preview Component** (toggle Desktop vs. Mobile preview rendering actual title, breadcrumb URL, and description in real time!)
     - OG Image URL/uploader + Canonical override + `noindex` / `nofollow` switches.

### B. `/admin/seo/redirects`
- TanStack Table + `nuqs` search/filter + Modal CRUD (`sourcePath`, `destinationPath`, `301/302`, `isActive`).
- Automatic safeguard: block redirect loops (`source === destination`) and block redirecting `/admin/*`.
- When editing a published blog post or service `slug`, auto-insert a `301` redirect from the old slug to the new slug (with a checkbox enabled by default).

### C. Optional Add-Ons (Implement When Requested)
- **IndexNow Ping**: Post to `https://api.indexnow.org/indexnow` with a stored key route (`/<key>.txt`) upon article publish/update.
- **Google Search Console API Dashboard Widget**: OAuth/Service Account integration querying Search Analytics (`clicks`, `impressions`, `CTR`, `position`) cached with Next.js `revalidateTag`.
