# Next.js Full-Stack Website + CMS Architecture Blueprint

Use this folder layout as the default structure for MoBrain Next.js websites with a custom Admin/CMS Dashboard.

## Directory Layout

```text
my-website/
├── AGENTS.md                        # Official Next.js doc pointer (keep intact!)
├── PRODUCT.md                       # Durable product scope, roles, languages, real data
├── DESIGN.md                        # Locked visual system (palette, AR/EN fonts, nav, tokens)
├── drizzle.config.ts
├── next.config.ts                   # poweredByHeader: false, security headers/CSP, avif/webp
├── app/
│   ├── layout.tsx                   # Root HTML, dir/lang, next/font, global providers, Sonner
│   ├── globals.css                  # Tailwind v4 @import + MoBrain custom tokens
│   ├── error.tsx                    # Branded RTL-safe error boundary (zero leaked traces)
│   ├── global-error.tsx             # Root fallback boundary
│   ├── not-found.tsx                # Helpful 404 navigation page
│   ├── sitemap.ts                   # Dynamic DB-driven sitemap
│   ├── robots.ts                    # Crawler policy (blocks /admin, /api)
│   ├── opengraph-image.tsx          # Dynamic default OG image
│   ├── manifest.ts                  # Web app manifest
│   ├── (site)/                      # Public Website Route Group (or [locale]/(site)/)
│   │   ├── layout.tsx               # Bespoke Public Navbar + Footer + JSON-LD Website schema
│   │   ├── page.tsx                 # Homepage (hero-first crafted)
│   │   ├── about/page.tsx
│   │   ├── services/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── privacy/page.tsx
│   │   └── terms/page.tsx
│   ├── (admin)/                     # Admin & CMS Route Group (Auth-gated!)
│   │   └── admin/
│   │       ├── layout.tsx           # Server auth guard + AdminSidebar + Topbar + Cmd+K
│   │       ├── loading.tsx          # Clean admin skeleton loader
│   │       ├── page.tsx             # Overview KPIs & recent activity
│   │       ├── posts/
│   │       │   ├── page.tsx         # TanStack DataTable + nuqs + Quick Edit/View/Delete modals
│   │       │   └── [id]/edit/page.tsx # Dedicated route ONLY for heavy rich-text article editor
│   │       ├── pages/page.tsx       # DataTable + Modal/Sheet CRUD
│   │       ├── categories/page.tsx  # DataTable + Modal CRUD
│   │       ├── inquiries/page.tsx   # DataTable + View Sheet + Status Modal
│   │       ├── users/page.tsx       # DataTable + Create/Edit Dialog + AlertDialog delete
│   │       ├── seo/
│   │       │   ├── page.tsx         # GSC/Bing/GA4/GTM/Pixel settings + Per-Page SEO SERP Editor
│   │       │   └── redirects/page.tsx # 301/302 Redirects DataTable + Modal CRUD
│   │       └── settings/page.tsx    # Site profile, languages, branding settings
│   └── api/
│       ├── auth/[...all]/route.ts   # Better Auth catch-all handler
│       └── health/route.ts          # Clean uptime & DB readiness endpoint (no secrets)
├── dal/                             # server-only Data Access Layer (narrow DTOs, RBAC guards)
│   ├── auth-guard.ts                # import "server-only"; requireSession / requireAdmin
│   ├── users.ts
│   └── seo.ts
├── components/
│   ├── ui/                          # shadcn/ui primitives (Phosphor icon library)
│   ├── site/                        # Public-only components (Navbar, Footer, Hero, Sections)
│   └── admin/                       # Dashboard-only (AppShell, DataTable, RowActions, SerpPreview)
├── db/
│   ├── index.ts                     # PostgreSQL + Drizzle instance
│   ├── schema/
│   │   ├── auth.ts                  # Better Auth tables + role enum
│   │   ├── content.ts               # Posts, Pages, Categories, Inquiries, Media
│   │   └── seo.ts                   # siteSeoSettings, pageSeoMeta, redirects
│   └── seed.ts                      # Realistic non-lorem seed script
└── lib/
    ├── auth.ts                      # Better Auth config + requireAdmin() helper
    ├── env.ts                       # Zod-validated environment schema
    ├── seo.ts                       # Metadata builder, canonicals, hreflang, safe JSON-LD
    └── validations/                 # Shared Zod schemas (client RHF + server actions/APIs)
```

## Critical Isolation Rules

1. **Public vs. Admin Styling**: `(site)/layout.tsx` carries editorial/brand styling and bespoke public Navbar. `(admin)/admin/layout.tsx` carries clean utilitarian `AppShell` tokens and `Sidebar`. They must NEVER leak styles into each other.
2. **Server-Side Auth Gate**: `(admin)/admin/layout.tsx` AND every admin Server Action / API route MUST validate session + role on the server (`requireAdmin()`). Never rely solely on client redirects or middleware cookies without DB/session verification.
3. **Read Local Next.js Docs**: Before writing route handlers, `proxy.ts`/`middleware.ts`, `next/image`, or `generateMetadata`, inspect `node_modules/next/dist/docs/` to match the exact installed Next.js version.
4. **No Fake Env Defaults**: Validate `DATABASE_URL`, `BETTER_AUTH_SECRET`, and `NEXT_PUBLIC_SITE_URL` in `lib/env.ts` with Zod; fail loudly on missing production secrets.
