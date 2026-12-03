# MoBrain Subagent Worker Protocol

Read this before writing any code or UI as a MoBrain subagent.

## Non-Negotiable Floor Gates

1. **Zero UI Emojis**: Never put Unicode emojis in JSX, headings, buttons, cards, badges, nav items, toasts, or table cells. Use `@phosphor-icons/react` instead.
2. **No Browser Native Dialogs**: Never call `window.alert`, `window.confirm`, or `window.prompt` (or bare `alert/confirm/prompt`). Use `Sonner` toasts and `shadcn/ui` `AlertDialog`.
3. **Phosphor Icons Only**: Use `@phosphor-icons/react`. Never import `lucide-react` or cliché AI icons (`Sparkles`, `Wand2`, `WandSparkles`).
4. **No Blind Package Installs**: Never install unlisted packages without `mo-research-pkg` research first.
5. **RTL-First Logical CSS**: Always write Tailwind logical classes (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end`, `rounded-s-`, `rounded-e-`, `border-s-`, `border-e-`) instead of `ml-`, `mr-`, `pl-`, `pr-`, `text-left`, `text-right`.
6. **Public vs. Dashboard Discipline**:
   - Public pages: multi-page routes (not single-page crammed unless requested), no eyebrow pills/centered-3-card AI clichés, follow `DESIGN.md`.
   - Dashboard: dedicated sidebar routes (no full pages inside tabs), standard CRUD in `Dialog`/`Sheet`, TanStack Table + `nuqs` pagination, direct Phosphor row icons (`<=3`) or `DropdownMenu` (`>3`), `Sonner` + `AlertDialog`.
7. **Technical SEO**: Never ship a Next.js website missing `sitemap.ts`, `robots.ts`, `generateMetadata`, canonicals, or `/admin/seo` verification wiring.
8. **Truthful Reporting**: Report only files read, edits made, and commands/tests actually run after your final edit.
