# Reference DataTable + nuqs + Modal CRUD Pattern

Use this composition as the canonical baseline for every CMS/Admin list page in MoBrain.

---

## 1. Server Page + Drizzle Query (`app/(admin)/admin/users/page.tsx`)

```tsx
import { count, desc, ilike, or, eq, and } from "drizzle-orm";
import { requireAdmin } from "@/dal/auth-guard";
import { db } from "@/db";
import { users } from "@/db/schema/auth";
import { UsersTableClient } from "@/components/admin/users/users-table-client";

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; pageSize?: string; q?: string; role?: string }>;
}) {
  await requireAdmin(["admin"]);
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const pageSize = [10, 20, 50].includes(Number(params.pageSize)) ? Number(params.pageSize) : 10;
  const q = params.q?.trim() ?? "";
  const role = params.role?.trim() ?? "";

  const filters = [];
  if (q) filters.push(or(ilike(users.name, `%${q}%`), ilike(users.email, `%${q}%`)));
  if (role) filters.push(eq(users.role, role));
  const where = filters.length > 0 ? and(...filters) : undefined;

  const [rows, [{ total }]] = await Promise.all([
    db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
        createdAt: users.createdAt,
      })
      .from(users)
      .where(where)
      .orderBy(desc(users.createdAt))
      .limit(pageSize)
      .offset((page - 1) * pageSize),
    db.select({ total: count() }).from(users).where(where),
  ]);

  return (
    <UsersTableClient
      data={rows}
      pagination={{ page, pageSize, total: Number(total) }}
    />
  );
}
```

---

## 2. Reusable `<DataTable />` + URL Pagination (`components/admin/data-table.tsx`)

```tsx
"use client";

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import {
  CaretDoubleLeft, CaretLeft, CaretRight, CaretDoubleRight, MagnifyingGlass,
} from "@phosphor-icons/react";
// + shadcn Table, Input, Button, Select, Skeleton...

export function useTableQueryParams() {
  return useQueryStates(
    {
      page: parseAsInteger.withDefault(1),
      pageSize: parseAsInteger.withDefault(10),
      q: parseAsString.withDefault(""),
    },
    { shallow: false } // triggers App Router server re-fetch cleanly
  );
}
```

**Pagination Footer Contract:**
- Left/start: `"Showing 1–10 of 142 results"`
- Center/end: `Rows per page` (`10`, `20`, `50`)
- Buttons: `CaretDoubleLeft`, `CaretLeft`, `Page X of Y`, `CaretRight`, `CaretDoubleRight` (each icon carries `rtl:rotate-180` so RTL direction reads naturally).

---

## 3. Row Actions + Modals (`components/admin/users/row-actions.tsx`)

```tsx
"use client";

import { useState } from "react";
import { Eye, PencilSimple, Trash } from "@phosphor-icons/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
// + shadcn Button, Tooltip, AlertDialog, UserDialog, UserViewSheet...

export function UserRowActions({ user }: { user: UserRow }) {
  const router = useRouter();
  const [viewOpen, setViewOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    setIsDeleting(true);
    try {
      await deleteUserAction(user.id);
      toast.success(`Deleted ${user.name}`);
      setDeleteOpen(false);
      router.refresh();
    } catch {
      toast.error("Failed to delete user. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="flex items-center justify-end gap-1">
      <TooltipButton label="View details" onClick={() => setViewOpen(true)}>
        <Eye className="size-4" />
      </TooltipButton>
      <TooltipButton label="Edit user" onClick={() => setEditOpen(true)}>
        <PencilSimple className="size-4" />
      </TooltipButton>
      <TooltipButton label="Delete user" variant="destructive-ghost" onClick={() => setDeleteOpen(true)}>
        <Trash className="size-4" />
      </TooltipButton>

      <UserViewSheet user={user} open={viewOpen} onOpenChange={setViewOpen} />
      <UserFormDialog mode="edit" initialData={user} open={editOpen} onOpenChange={setEditOpen} />
      <DeleteConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title={`Delete "${user.name}"?`}
        loading={isDeleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
```
