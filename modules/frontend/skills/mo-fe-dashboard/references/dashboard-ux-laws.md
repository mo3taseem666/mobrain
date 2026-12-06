# Dashboard & CMS UX Laws (Floor / Reflex / Finish)

## 1. Navigation & Layout Architecture (`AppShell`)
- **Persistent Collapsible Sidebar**: Organized into clear semantic groups (`Overview`, `Content`, `Audience`, `SEO & Growth`, `System`). Active route highlighted clearly via `aria-current="page"` and bold/duotone Phosphor icon.
- **Sticky Compact Topbar**: Mobile sidebar trigger + Breadcrumbs showing current route depth + `Cmd+K` Command Palette search trigger + Locale/Theme switcher + User avatar menu.
- **No Pages Crammed Into Tabs**:
  - **WRONG**: `/admin/page.tsx` with `<Tabs>` for `Users | Posts | SEO | Settings`.
  - **RIGHT**: `/admin/users`, `/admin/posts`, `/admin/seo`, `/admin/settings` as first-class App Router pages.
  - **ALLOWED Tabs**: Inside `/admin/seo` (`GSC & Analytics | Page SEO | Sitemap Health`) or inside a single Modal (`Details | Permissions`).

## 2. Smart Modal / Sheet CRUD Law
- **Create / Edit (Standard Entities)**: Triggered by `+ New <Entity>` header button or row `Edit` icon -> opens `Dialog` (4–8 fields) or `Sheet` (8–14 fields). Never navigates away from the filtered/paginated table context.
- **View Details**: Row `View` (`Eye`) icon opens a clean read-only `Sheet` or `Dialog` displaying formatted timestamps, status badges, relations, and quick jump-to-edit action.
- **Heavy Rich Content Editors**: Long-form articles with block/rich-text editor + cover upload + live Google SERP preview use `/admin/posts/new` and `/admin/posts/[id]/edit` (or Wide Sheet) so the editor has comfortable breathing room—while `Quick Edit` (title, slug, status, category) still works in a `Dialog` right from the table.
- **Form Submission UX**:
  - Client + Server validation with identical Zod schema.
  - Field-level inline error messages under invalid inputs (never a generic "Error" toast alone).
  - Submit button shows `<CircleNotch className="animate-spin" />` + disabled state during pending mutation.
  - Dirty-state protection or crisp Reset on close so opening "Create" after "Edit" never leaks stale values!

## 3. Row Actions & Destructive Confirmations
- **Direct Icon Buttons (`<= 3` actions)**:
  - `Eye` (View) -> opens View Modal/Sheet
  - `PencilSimple` (Edit) -> opens Edit Modal/Sheet
  - `Trash` (Delete) -> opens `AlertDialog` (destructive styling)
  - Wrap every icon button in `<Tooltip>` + `aria-label` so accessibility and clarity are 100%.
- **Overflow Menu (`> 3` actions)**:
  - `DotsThreeVertical` -> `DropdownMenu` grouped logically (View / Edit / Duplicate / Toggle Publish --- separator --- Delete in red).
- **Delete `AlertDialog`**:
  - Names the exact record being deleted (e.g., `Delete article "Next.js SEO Guide"?`).
  - Explains consequences ("This cannot be undone" or "Will move to trash").
  - Disables Cancel/Confirm while deleting, shows spinner, refreshes table, and pops `Sonner` confirmation.

## 4. Tables, Filtering & Pagination
- Search input debounced (`300ms`) synced to `?q=` via `nuqs` (and resets `?page=1` when search/filter changes!).
- Multi-filter toolbar (Status select, Category select, Date range, Reset filters button shown only when active).
- Column sorting toggles `?sort=createdAt:desc` via `nuqs`.
- Sticky or clean table header, subtle hover row background, right/end-aligned numeric columns with `tabular-nums`, concise cells with truncation + tooltip on long text.
- Pagination footer ALWAYS displays: total item count, range (`Showing 11–20 of 84`), `Rows per page` selector (`10`, `20`, `50`), and First / Prev / Next / Last buttons.
