"use server";

import { z } from "zod";
import { requireAdmin } from "@/dal/auth-guard";

const updateUserSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2).max(100),
});

export async function updateUserAction(input: unknown) {
  await requireAdmin(["admin"]);
  const parsed = updateUserSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input" };
  }
  return { ok: true, data: parsed.data };
}
