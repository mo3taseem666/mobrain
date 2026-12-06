---
name: mo-arch-backend
description: Model-invoked Backend, Database & Next.js Full-Stack Data Contracts. Use when designing Drizzle PostgreSQL schemas, server-only dal/ repositories, DTO projections, Server Actions vs Route Handlers, caching/revalidation, or pagination endpoints.
---

# MoBrain Backend & Data Contracts (`mo-arch-backend`)

Clean full-stack boundaries keep queries fast, prevent leaked fields (`F11`), isolate auth guards (`F12`), and survive Next.js 16+ Server Components & `cacheComponents` without runtime bugs.

Read [data-and-api-contracts.md](./references/data-and-api-contracts.md) for copy-ready Drizzle, DAL, Server Action, and pagination recipes.

## Core Architectural Rules

1. **`import "server-only"` Data Access Layer (`dal/`)**:
   - Place all reads/writes under `dal/` (never call `db.select()` inline across random page components).
   - Explicitly select narrow DTO projections (`.select({ id, name, slug, status, updatedAt })`)—**never** expose password hashes, tokens, or raw internal rows to RSC props.
2. **Drizzle Schema & Performance Discipline**:
   - Define foreign-key indexes (`index("...").on(table.authorId)`), unique slug indexes, and explicit `createdAt` / `updatedAt` timestamps on every core entity.
   - Use **parameterized Drizzle query builders ONLY** (`eq`, `and`, `ilike`, `inArray`). NEVER interpolate variables into `sql.raw(...)` (`F11`).
3. **Server Actions vs. Route Handlers Decision Matrix**:
   - **Server Actions (`"use server"`)**: App UI form submissions and `/admin` CRUD mutations (`createPost`, `updateSettings`, `deleteRedirect`). Every exported action MUST validate input with `zod` `safeParse()` and verify `requireSession()`/`requireAdmin()` + resource ownership inside itself (`F12`), returning typed `{ ok: true, data } | { ok: false, error, fieldErrors }`. Public unauthenticated actions (e.g., contact/waitlist) document `// mobrain-public-action:` + enforce rate limiting & Zod.
   - **Route Handlers (`app/api/.../route.ts`)**: Better Auth endpoints, third-party signed webhooks, streaming AI/SSE responses, magic-byte file uploads, and public GET JSON feeds.
4. **Pagination, Search & Caching (`next/cache`)**:
   - Pair `/admin` server-side DataTables with `nuqs` search params (`page`, `pageSize`, `q`, `sort`) returning `{ items, totalCount, page, pageSize }`.
   - Call `revalidatePath` / `revalidateTag` on every successful mutation; when Next.js `cacheComponents: true` is active, isolate dynamic DB/time/cookie reads inside `<Suspense>` boundaries rather than crashing static shells.
