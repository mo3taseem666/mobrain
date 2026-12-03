"use client";

import { useState } from "react";
import { Eye, PencilSimple, Trash } from "@phosphor-icons/react";
import { toast } from "sonner";
import { parseAsInteger, useQueryState } from "nuqs";
import { useReactTable, getCoreRowModel } from "@tanstack/react-table";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogContent } from "@/components/ui/alert-dialog";

export default function CleanAdminUsersPage({ data = [] }: { data?: Array<{ id: string; name: string }> }) {
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const table = useReactTable({
    data,
    columns: [],
    getCoreRowModel: getCoreRowModel(),
  });

  function handleSave() {
    toast.success("Saved user changes");
    setEditOpen(false);
  }

  return (
    <div className="p-6 text-start">
      <div className="ms-auto flex items-center gap-2">
        <button onClick={() => setEditOpen(true)}>
          <PencilSimple className="size-4" />
        </button>
        <button onClick={() => setDeleteOpen(true)}>
          <Trash className="size-4" />
        </button>
        <button onClick={() => setPage(page + 1)}>
          <Eye className="size-4" />
        </button>
      </div>
      <div data-rows={table.getRowModel().rows.length}>DataTable Wrapper</div>
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <form onSubmit={handleSave}>
            <input name="name" />
          </form>
        </DialogContent>
      </Dialog>
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>Confirm delete</AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
