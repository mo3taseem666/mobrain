---
name: mo-seo-tech
description: Model-invoked Next.js Technical SEO & GSC CMS skill. Activate for metadataBase, generateMetadata, canonicals, bilingual hreflang, sitemap.ts/robots.ts, XSS-safe JSON-LD, AI crawler RSC renderability (GPTBot/ClaudeBot/PerplexityBot), single-hop 301s, or /admin/seo & redirects screens.
---

# MoBrain Next.js Technical SEO & AI Crawlability (`mo-seo-tech`)

Every website ships production-ready for search engines, social sharing, and Google Search Console out of the box—manageable directly from `/admin/seo` without touching code.

## Layer 1: Next.js App Router Technical SEO

Read [nextjs-seo-checklist.md](./references/nextjs-seo-checklist.md) for copy-ready patterns:
- **`metadataBase` & `generateMetadata()`**: Configured in `app/layout.tsx` and overridden cleanly per route (`title` template, `description`, `openGraph`, `twitter`).
- **GSC & Domain Verification**: Root `generateMetadata()` reads `site_seo_settings` from PostgreSQL and injects `verification.google` (plus Bing/Yandex `verification.other`) dynamically.
- **Canonicals & `hreflang`**: Every public page outputs an absolute `alternates.canonical`, and multilingual sites output `alternates.languages` (`ar`, `en`, `x-default`).
- **Dynamic `app/sitemap.ts` & `app/robots.ts`**: Live DB-driven XML sitemap excluding drafts and `noindex` routes; `robots.ts` allows search/AI bots per policy while disallowing `/admin` and `/api`.
- **`app/opengraph-image.tsx` & `app/manifest.ts`**: Default social card and PWA manifest.
- **XSS-Safe Typed JSON-LD**: Co-located `Organization`, `WebSite`, `BreadcrumbList`, `Article`, `Product`, and `FAQPage` schemas serialized with `.replace(/</g, "\\u003c")`.
- **Core Web Vitals**: `next/image` with explicit `sizes`/`priority` on LCP hero visuals + `next/font/google` + zero layout shift.
- **2026 AI Crawler & RSC Renderability (`GPTBot`, `ClaudeBot`, `PerplexityBot`)**: Because AI crawlers rarely execute client-side JS bundles, render primary copy, question headings, comparison tables, canonical URLs, internal links, and dense JSON-LD (`Organization`, `Article`, `FAQPage`, `Product`) inside server-rendered RSC HTML (never trap public copy inside `"use client"` root wrappers). Avoid multi-hop redirect chains (use single-hop `301`s) and collaborate with `mo-seo-content` so schema claims match visible text verbatim.

## Layer 2: Admin Dashboard SEO & GSC Suite (`/admin/seo`)

Read [cms-seo-schema.md](./references/cms-seo-schema.md) for the Drizzle schema and UI architecture:
1. **`/admin/seo` — Verification & Tracking Tab**:
   - Paste **Google Search Console verification code**, **Bing verification**, **GA4 Measurement ID**, **GTM Container ID**, **Meta Pixel**, and **Microsoft Clarity** once in the dashboard.
   - Scripts render conditionally on `(site)` ONLY when enabled, loaded safely via `@next/third-parties/google` or `next/script` (`afterInteractive`)—never loaded on `/admin`.
2. **`/admin/seo` + Per-Post/Page Editor — SERP & Metadata Control**:
   - Meta Title (`50–60` char meter), Meta Description (`140–160` char meter), **Live Google SERP Preview (Desktop & Mobile)**, OG Image picker, Canonical override, `noindex/nofollow` toggle, and clean Slug editor (automatically offering/creating a 301 redirect when changing a published slug).
3. **`/admin/seo/redirects` — 301/302 Redirects Manager**:
   - Full TanStack DataTable + Modal CRUD for source path -> target path (`301` permanent / `302` temporary) + active toggle, resolved in Next.js middleware/proxy before returning 404.
4. **Optional Add-ons (When Requested)**: IndexNow publish pings and Google Search Console Search Analytics API OAuth widget (`cms-seo-schema.md`).
