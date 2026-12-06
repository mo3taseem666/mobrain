# Drizzle DAL, API Contracts & Mutation Envelopes

## 1. Narrow `server-only` DAL Pattern (`dal/projects.ts`)

```ts
import "server-only";
import { desc, eq, ilike, count } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";

export interface ProjectListDto {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  status: "draft" | "published";
  updatedAt: Date;
}

export async function listProjectsPage(params: {
  page: number;
  pageSize: number;
  q?: string;
}): Promise<{ items: ProjectListDto[]; totalCount: number }> {
  const offset = Math.max(0, (params.page - 1) * params.pageSize);
  const where = params.q ? ilike(projects.titleEn, `%${params.q}%`) : undefined;

  const [items, totalRow] = await Promise.all([
    db
      .select({
        id: projects.id,
        slug: projects.slug,
        titleAr: projects.titleAr,
        titleEn: projects.titleEn,
        status: projects.status,
        updatedAt: projects.updatedAt,
      })
      .from(projects)
      .where(where)
      .orderBy(desc(projects.updatedAt))
      .limit(params.pageSize)
      .offset(offset),
    db.select({ value: count() }).from(projects).where(where),
  ]);

  return { items, totalCount: Number(totalRow[0]?.value ?? 0) };
}
```

## 2. Typed ActionResult Envelope + Auth & Zod Inside Action (`F12`)

```ts
"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth-guards";
import { updateProjectById } from "@/dal/projects";

export type ActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

const UpdateSchema = z.object({
  id: z.string().uuid(),
  titleEn: z.string().trim().min(3).max(140),
  status: z.enum(["draft", "published"]),
});

export async function updateProjectAction(input: unknown): Promise<ActionResult> {
  await requireAdmin();
  const parsed = UpdateSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Validation failed",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }
  await updateProjectById(parsed.data.id, parsed.data);
  revalidatePath("/admin/projects");
  revalidatePath("/");
  return { ok: true, data: undefined };
}
```

## 3. Environment Schema (`lib/env.ts` — `server-only`)

Validate all server secrets (`DATABASE_URL`, `BETTER_AUTH_SECRET`, `RESEND_API_KEY`) once with Zod at startup inside a `server-only` module (`F07`/`F08`), and expose zero private credentials via `NEXT_PUBLIC_*`.
