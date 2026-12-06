# Security Department Rules (`mobrain-security`)

- **Always**: Verify session, role (`RBAC`), ownership (`Anti-IDOR`), and Zod `safeParse()` inside every Server Action & Route Handler—never rely on `middleware.ts`/`proxy.ts` alone (`F12`); keep DB queries in `import "server-only"` `dal/` with narrow DTOs; use parameterized Drizzle only (`F11`); sanitize rich HTML with `isomorphic-dompurify` (`"use cache"` helper, `F10`); escape JSON-LD `<`; configure CSP + security headers, magic-byte upload checks, rate limits, and `isSafeRelativePath()` redirects.
- **Never**: Hardcode secrets or expose private env vars in `NEXT_PUBLIC_*` (`F07`/`F08`); call `eval()`/`innerHTML` (`F09`).
