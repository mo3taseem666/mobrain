---
name: mo-sec-shield
description: Model-invoked Next.js Full-Stack & Admin CMS security skill. Activate whenever writing Server Actions, Route Handlers, Better Auth guards, Drizzle DAL queries, file uploads, CSP/security headers, redirects, HTML sanitization, or rate limiting.
---

# MoBrain Next.js Security Shield (`mo-sec-shield`)

Next.js App Router applications have distinct security boundaries: every exported Server Action and Route Handler is a public HTTP endpoint, and RSC props serialize across the network into HTML payloads. Never leave security to chance or middleware alone.

## Non-Negotiable Security Floors

### 1. Never Rely on Middleware / Proxy Alone (`CVE-2025-29927` Lesson)
- `middleware.ts` / `proxy.ts` is for UX redirects and routing—**never** your sole authorization barrier.
- **Every** Server Action (`"use server"`), Route Handler (`app/api/**` — checked by `F13`), and Server Component under `(admin)/` (`app/(admin)/admin/layout.tsx` MUST stay an `async` Server Component calling `requireAdmin()`, never `"use client"`) MUST verify authentication, role (`RBAC`), and resource ownership (`Anti-IDOR` via `and(eq(table.id, id), eq(table.orgId, orgId))`—never unscoped `db.delete(table)`) inside itself.
- Read [dal-auth-server-actions.md](./references/dal-auth-server-actions.md) for the mandatory `requireSession()` / `requireAdmin()` / `runProtectedAction()` patterns.

### 2. `server-only` Data Access Layer (DAL) & Narrow DTOs
- Place all database queries inside `dal/` and add `import "server-only";` at line 1 of every DAL file so secrets/queries can never be imported into `"use client"` bundles.
- Always project narrow safe columns (`.select({ id, name, email, role })`). **Never** return raw Drizzle user rows (which include password hashes, tokens, or internal metadata) to Client Components or RSC props.

### 3. Zero Injection (XSS, SQLi, Eval)
- Use parameterized Drizzle queries ONLY. **Never** interpolate variables into `sql.raw(\`...${...}\`)` or `.execute(...)`.
- Sanitize any rich HTML from CMS or markdown before rendering with `isomorphic-dompurify` (`DOMPurify.sanitize(...)`). With Next.js 16+ `cacheComponents: true`, wrap `DOMPurify.sanitize()` inside an `async function sanitizeHtml(html) { "use cache"; ... }` helper (since `jsdom` reads current time during SSR prerender).
- Escape JSON-LD `<script>` output with `.replace(/</g, "\\u003c")`.
- Never use `eval()`, `new Function()`, or direct DOM `.innerHTML =`.

### 4. Secrets, Env Vars & Error Hygiene
- Zero hardcoded API keys, PATs, or private keys in source files.
- Never prefix server secrets (`DATABASE_URL`, `BETTER_AUTH_SECRET`, `RESEND_API_KEY`, `SERVICE_ROLE`) with `NEXT_PUBLIC_`.
- Validate all server environment variables with Zod inside `lib/env.ts` marked `import "server-only"`.
- Catch database/internal errors on the server and return safe user-facing messages + branded `app/error.tsx` boundaries—never leak stack traces or SQL errors to clients.

### 5. Security Headers, Uploads, Redirects & Rate Limiting
Read [headers-csp-uploads-ratelimit.md](./references/headers-csp-uploads-ratelimit.md) and verify with [owasp-nextjs-checklist.md](./references/owasp-nextjs-checklist.md):
- Configure `poweredByHeader: false`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Strict-Transport-Security`, and a practical CSP in `next.config.ts`.
- Validate file uploads by **magic bytes**, explicit size limits (`<= 5 MB`), randomized UUID filenames, and block raw `.svg` uploads.
- Guard every `callbackUrl` and `/admin/seo/redirects` entry with `isSafeRelativePath()` (blocks `//evil.com`, `javascript:`, `data:`).
- Enforce rate limiting on `/api/auth/*`, `/contact`, and upload endpoints.
