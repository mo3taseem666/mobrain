---
name: mo-web-dashboard
description: Model-invoked Admin & CMS UI/UX laws: sidebar routes, Dialog/Sheet CRUD, TanStack DataTable + nuqs pagination, Sonner toasts, and AlertDialog deletes. Do NOT use for public marketing websites.
---

# MoBrain Dashboard & CMS Craft (`mo-web-dashboard`)

Admin dashboards fail when AI builds stock shadcn clones, dumps inline forms above tables, crams entire modules into tabs, ignores pagination, or fires `window.confirm`. Enforce strict utilitarian UX craft.

## Mandatory Tech Stack
- **UI Primitives**: `shadcn/ui` initialized with `shadcn@latest init --rtl` and `"iconLibrary": "phosphor"` in `components.json` + MoBrain's [custom-tokens-preset.md](./references/custom-tokens-preset.md) (never raw untouched shadcn zinc defaults).
- **Tables & URL State**: `@tanstack/react-table` + `nuqs` (URL-synced `page`, `pageSize`, `q`, `sort`, `status`).
- **Forms & Validation**: `react-hook-form` + `@hookform/resolvers/zod` + shared `zod` schemas validated on both client and Server Action / API.
- **Feedback**: `sonner` for toasts + shadcn `AlertDialog` for destructive confirmations.

## Non-Negotiable UX Laws (Details in [dashboard-ux-laws.md](./references/dashboard-ux-laws.md))

1. **Dedicated Sidebar Routes (No Pages-in-Tabs)**: Every CMS/Admin resource (`/admin/posts`, `/admin/categories`, `/admin/users`, `/admin/inquiries`, `/admin/seo`, `/admin/seo/redirects`, `/admin/settings`) lives on its own route in the `Sidebar`. Use `Tabs` ONLY to group cohesive sub-panels inside a single record or settings screen (e.g., `General | Tracking Codes | Social OG`).
2. **Smart Modal / Sheet CRUD Law**:
   - **Standard CRUD** (Create / Edit / View users, categories, tags, redirects, products, short inquiries, settings items): **ALWAYS** opens in a `Dialog` (Modal) or `Sheet` (RTL-aware slide-over). NEVER render an inline `<form>` above or below a list page!
   - **Heavy Rich Editors Only** (long-form CMS blog posts with WYSIWYG + media picker + live SERP preview): open in a **Wide Sheet (`sm:max-w-3xl`)** or a dedicated sub-route (`/admin/posts/[id]/edit`) while keeping Quick Edit / View / Create-Draft modals accessible from the list.
3. **DataTable & Row Actions Contract** (Implementation in [datatable-pattern.md](./references/datatable-pattern.md)):
   - **Row Actions**: When a row has `<= 3` actions (View, Edit, Delete), render crisp direct Phosphor icon buttons (`Eye`, `PencilSimple`, `Trash`) with `Tooltip` labels—each triggering its dedicated View `Sheet`/`Dialog`, Edit `Dialog`, or Delete `AlertDialog`. When `> 3` actions exist (e.g., Publish, Duplicate, Archive), render a clean `DropdownMenu` (`DotsThreeVertical`).
   - **Server-Side Pagination**: Show total count, current range, `Rows per page` (`10 / 20 / 50`), First/Prev/Next/Last buttons, all persisted in URL query params via `nuqs`.
   - **Real States**: Always ship Table Skeleton loading, thoughtful Empty State with primary Create action button, and Error boundary.
4. **Alerts & Feedback Floor**:
   - **ZERO** `window.alert`, `window.confirm`, `window.prompt`.
   - Every mutation shows pending spinner state inside the submit/confirm button, disables double-submit, closes the modal on success, refreshes server data (`router.refresh()`), and triggers a `Sonner` toast.
5. **RTL-First Admin Shell**: Support `dir="rtl"` / `dir="ltr"` cleanly (`Sheet side={isRtl ? "left" : "right"}`, logical padding `ms-/me-/ps-/pe-`, `Sonner` positioned cleanly, `Cmd+K` Command Palette).
