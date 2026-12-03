# Server-Only DAL, Auth Guards & Protected Server Actions

Follow these patterns in every Next.js Full-Stack + Admin CMS project.

---

## 1. `server-only` Auth & Session Helpers (`dal/auth-guard.ts`)

```ts
import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export const getCurrentSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});

export async function requireSession() {
  const session = await getCurrentSession();
  if (!session?.user) {
    redirect("/login");
  }
  return session;
}

export async function requireAdmin(allowedRoles: readonly string[] = ["admin", "editor"]) {
  const session = await requireSession();
  if (!allowedRoles.includes(session.user.role ?? "user")) {
    throw new Error("FORBIDDEN");
  }
  return session;
}
```
*Note: Call `requireAdmin()` inside `(admin)/admin/layout.tsx`, inside EVERY admin Server Component page, AND inside EVERY admin Server Action / Route Handler.*

---

## 2. Narrow DTO Projections (`dal/users.ts`)

```ts
import "server-only";
import { db } from "@/db";
import { users } from "@/db/schema/auth";
import { requireAdmin } from "./auth-guard";

// RIGHT: Explicit narrow DTO projection (never leaks passwordHash, tokens, internal flags)
export async function listSafeUsers(limit = 10, offset = 0) {
  await requireAdmin(["admin"]);
  return db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      createdAt: users.createdAt,
    })
    .from(users)
    .limit(limit)
    .offset(offset);
}
```

---

## 3. Protected Server Action Wrapper (`lib/safe-action.ts`)

Every mutation enforces **Auth + RBAC + Zod Validation + Clean Error Shape**:

```ts
import "server-only";
import type { z } from "zod";
import { requireAdmin, requireSession } from "@/dal/auth-guard";

type ActionResult<T> = { ok: true; data: T } | { ok: false; error: string };

export async function runProtectedAction<TSchema extends z.ZodTypeAny, TOut>(
  schema: TSchema,
  rawInput: unknown,
  options: { roles?: readonly string[] },
  handler: (data: z.infer<TSchema>, userId: string) => Promise<TOut>
): Promise<ActionResult<TOut>> {
  try {
    const session = options.roles?.length
      ? await requireAdmin(options.roles)
      : await requireSession();

    const parsed = schema.safeParse(rawInput);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
    }

    const data = await handler(parsed.data, session.user.id);
    return { ok: true, data };
  } catch (err) {
    if (err instanceof Error && err.message === "FORBIDDEN") {
      return { ok: false, error: "You do not have permission for this action." };
    }
    console.error("[ServerAction Error]", err);
    return { ok: false, error: "An unexpected error occurred. Please try again." };
  }
}
```

### Anti-IDOR Ownership Check (User-Owned Records)
When a non-admin updates or deletes a record by `id`, ALWAYS include `and(eq(table.id, id), eq(table.authorId, session.user.id))` in the `WHERE` clause rather than checking `id` alone!

---

## 4. Public Server Actions (Contact / Newsletter)

Public forms (no session required) STILL MUST validate input with Zod, apply rate limiting + honeypot check, and include an explicit comment documenting why auth is omitted so `F12` audits stay intentional:
```ts
"use server";
// mobrain-public-action: public contact inquiry submission protected by Zod + rate limit
```
