# Next.js App Router Technical SEO Checklist & Patterns

Follow these concrete App Router patterns so every website launches crawlable, fast, and verifiable.

---

## 1. Root `generateMetadata()` Wired to DB Settings (`app/layout.tsx`)

```tsx
import type { Metadata } from "next";
import { getSiteSeoSettings } from "@/lib/seo";
import { env } from "@/lib/env";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSeoSettings();

  return {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    title: {
      default: settings.defaultTitle,
      template: `%s | ${settings.siteName}`,
    },
    description: settings.defaultDescription,
    verification: {
      google: settings.googleSiteVerification || undefined,
      other: settings.bingSiteVerification
        ? { "msvalidate.01": settings.bingSiteVerification }
        : undefined,
    },
    openGraph: {
      type: "website",
      siteName: settings.siteName,
      images: settings.defaultOgImage ? [{ url: settings.defaultOgImage }] : undefined,
    },
    twitter: { card: "summary_large_image" },
  };
}
```

---

## 2. Dynamic `app/sitemap.ts` & `app/robots.ts`

```ts
// app/sitemap.ts
import type { MetadataRoute } from "next";
import { db } from "@/db";
import { posts, pageSeoMeta } from "@/db/schema";
import { eq } from "drizzle-orm";
import { env } from "@/lib/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const publishedPosts = await db
    .select({ slug: posts.slug, updatedAt: posts.updatedAt, noIndex: posts.noIndex })
    .from(posts)
    .where(eq(posts.status, "published"));

  const staticRoutes = ["/", "/about", "/services", "/blog", "/contact"].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const postRoutes = publishedPosts
    .filter((p) => !p.noIndex)
    .map((p) => ({
      url: `${baseUrl}/blog/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [...staticRoutes, ...postRoutes];
}
```

```ts
// app/robots.ts
import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
```

---

## 3. Canonical & Bilingual `hreflang` Helper (`lib/seo.ts`)

```ts
export function buildAlternates(path: string, locales: readonly string[] = ["ar", "en"]) {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return {
    canonical: cleanPath,
    languages: Object.fromEntries([
      ...locales.map((loc) => [loc, `/${loc}${cleanPath === "/" ? "" : cleanPath}`]),
      ["x-default", cleanPath],
    ]),
  };
}
```

---

## 4. XSS-Safe Co-Located JSON-LD Component

```tsx
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
```
Always co-locate `Article` JSON-LD inside `blog/[slug]/page.tsx`, `BreadcrumbList` inside `[slug]` detail pages, and `Organization` + `WebSite` inside `(site)/layout.tsx`.

---

## 5. Third-Party Scripts (`@next/third-parties/google`)

Load GA4 / GTM ONLY on public `(site)/layout.tsx` when IDs exist in DB settings:
```tsx
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";

{seo.gtmId ? <GoogleTagManager gtmId={seo.gtmId} /> : null}
{seo.ga4Id && !seo.gtmId ? <GoogleAnalytics gaId={seo.ga4Id} /> : null}
```
Validate IDs strictly with Zod (`/^G-[A-Z0-9]+$/`, `/^GTM-[A-Z0-9]+$/`, `/^\d+$/` for Meta Pixel) before saving to DB to prevent arbitrary script injection.
