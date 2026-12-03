# OWASP + Next.js 16 Production Security Audit Checklist

Verify every item below before shipping a Next.js Full-Stack + Admin CMS website.

## 1. Authentication, Sessions & Authorization
- [ ] **No Middleware-Only Auth**: `(admin)/admin/layout.tsx`, every admin page, every Route Handler, and every Server Action calls `requireSession()` / `requireAdmin()`.
- [ ] **Anti-IDOR**: Mutations scope `WHERE` clauses by `authorId` / `organizationId` unless the caller holds a verified admin role.
- [ ] **Strong Session Cookies**: `httpOnly`, `sameSite: "lax"`, `secure: true` in production (`Better Auth` defaults), and `BETTER_AUTH_SECRET` >= 32 random bytes validated by Zod.
- [ ] **Open-Redirect Protection**: Login `callbackUrl` and `/admin/seo/redirects` validate targets with `isSafeRelativePath()` and disallow redirecting `/admin/*`.

## 2. Data Access Layer & RSC Payload Hygiene
- [ ] **DAL Isolation**: All DB reads/writes live in `dal/` with `import "server-only";`.
- [ ] **Narrow DTOs**: Zero raw user objects (`passwordHash`, session tokens, internal notes) passed into Client Components.
- [ ] **Parameterized Queries**: Zero `sql.raw(\`...${...}\`)` string interpolation.

## 3. XSS, HTML Sanitization & Third-Party Scripts
- [ ] **DOMPurify**: Any rich HTML rendered via `dangerouslySetInnerHTML` passes through `isomorphic-dompurify`.
- [ ] **XSS-Safe JSON-LD**: Serialized JSON-LD replaces `<` with `\u003c`.
- [ ] **Analytics ID Validation**: `/admin/seo` validates GA4 (`/^G-[A-Z0-9]+$/`), GTM (`/^GTM-[A-Z0-9]+$/`), and Meta Pixel (`/^\d+$/`) with Zod before persisting or injecting scripts.
- [ ] **Zero `eval`**: No `eval()`, `new Function()`, or direct `.innerHTML` writes.

## 4. Infrastructure, Secrets & Supply Chain
- [ ] **Zero Secret Leaks**: No hardcoded API keys/tokens; no server secret named `NEXT_PUBLIC_*`.
- [ ] **Headers Active**: `poweredByHeader: false`, CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `HSTS`.
- [ ] **Upload Hardening**: Size caps + magic-byte checks + UUID filenames + no unsanitized SVGs.
- [ ] **Branded Error Boundaries**: `app/error.tsx` and `app/global-error.tsx` catch faults gracefully without exposing stack traces or SQL messages.
- [ ] **Dependency Hygiene**: `pnpm audit --prod` passes with zero critical/high unmitigated vulnerabilities.
