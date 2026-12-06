# Security Headers, CSP, Safe Uploads, Redirects & Rate Limiting

---

## 1. Production Security Headers (`next.config.ts`)

```ts
import type { NextConfig } from "next";

const cspHeader = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' https://fonts.gstatic.com",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: cspHeader },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
};

export default nextConfig;
```
*(When using nonce-based strict CSP in dynamic SSR apps, configure per-request nonces in `proxy.ts` / `middleware.ts` per Next.js bundled docs in `node_modules/next/dist/docs/`.)*

---

## 2. Safe File Uploads (CMS Media)

Never trust `file.name` or `file.type` from the browser alone:
1. Require authenticated admin/editor session BEFORE reading multipart bytes.
2. Enforce strict size cap (`const MAX_BYTES = 5 * 1024 * 1024;`).
3. Inspect leading **magic bytes** of the `Buffer`/`Uint8Array` to verify actual format (`89 50 4E 47` PNG, `FF D8 FF` JPEG, `52 49 46 46 ... 57 45 42 50` WebP).
4. **Block raw `.svg` uploads** from untrusted/editor uploads unless strictly sanitized/rasterized (SVGs execute embedded `<script>` tags on same-origin!).
5. Generate a fresh `crypto.randomUUID() + safeExt` filename—never join `file.name` directly onto disk paths (prevents `../` traversal).

---

## 3. Open-Redirect & Protocol Safety (`lib/url-safety.ts`)

Use on login `callbackUrl`, header redirects, and `/admin/seo/redirects`:

```ts
export function isSafeRelativePath(input: string): boolean {
  if (!input || !input.startsWith("/")) return false;
  if (input.startsWith("//") || input.startsWith("/\\")) return false;
  return !/^\/?(?:javascript|data|vbscript):/i.test(input);
}

export function sanitizeHref(url: string | null | undefined): string {
  if (!url) return "#";
  const trimmed = url.trim();
  if (trimmed.startsWith("/")) return isSafeRelativePath(trimmed) ? trimmed : "/";
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.toString() : "#";
  } catch {
    return "#";
  }
}
```

---

## 4. Rate Limiting

Protect `/api/auth/**`, `/contact` inquiry mutations, password resets, and upload endpoints:
- Prefer distributed rate limiting (Upstash Redis / PostgreSQL sliding-window table) for serverless or multi-instance production; use an explicit bounded sliding-window limiter for single-VPS Node deployments.
- Return HTTP `429` with `Retry-After` header and a clean Arabic/English toast message.
