"use server";

import { sql } from "drizzle-orm";

export async function deleteUserUnsafe(id: string) {
  return sql.raw(`DELETE FROM users WHERE id = '${id}'`);
}
