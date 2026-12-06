---
name: mo-seo-tech
description: Model-invoked Next.js Technical SEO & GSC CMS skill. Activate for metadataBase, generateMetadata, canonicals, bilingual hreflang, sitemap.ts/robots.ts, XSS-safe JSON-LD, AI crawler RSC renderability (GPTBot/ClaudeBot/PerplexityBot), single-hop 301s, or /admin/seo & redirects screens.
---

# MoBrain Next.js Technical SEO & AI Crawlability (`mo-seo-tech`)

Every website ships production-ready for search engines, social sharing, and Google Search Console out of the box—manageable directly from `/admin/seo` without touching code.

## Layer 1: Next.js App Router Technical SEO

Read [nextjs-seo-checklist.md](./references/nextjs-seo-checklist.md) for copy-ready patterns:
- **`metadataBase` & `generateMetadata()`**: Configured in root/locale layout (`metadataBase`) and overridden cleanly per route without double-appending brand suffixes inside `<title>`. Validate supported locales explicitly inside `generateMetadata()` and return `robots: { index: false, follow: false }` on 404/missing `[slug]` states so error pages never inherit parent canonicals.
- **SSR `<html lang dir>` Parity & Root `308`/`301` Redirects**: Avoid hardcoding `<html lang="ar" dir="rtl">` in shared root layouts when serving `/en/*` (crawlers ignore client `useEffect` mutations). Use `permanentRedirect("/ar")` (`308`) or `next.config.ts` permanent `301` on root `/` rather than temporary `307` `redirect()`.
- **Next.js 16+ `htmlLimitedBots` & Streaming Parity**: When `cacheComponents: true` is active, include `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, and `PerplexityBot` inside `htmlLimitedBots` (`next.config.ts`) so bots receive blocking SSR metadata & complete body HTML.
- **Domain Verification & Env Safety**: Never leave `.example` domains or emails as fallback URLs inside live `sitemap.ts`/`robots.ts`/JSON-LD. Read verified `site_seo_settings` cleanly from `dal/`.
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
