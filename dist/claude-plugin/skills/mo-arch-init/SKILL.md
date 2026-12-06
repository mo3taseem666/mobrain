---
name: mo-arch-init
description: User-invoked Next.js full-stack website and Admin/CMS bootstrapper. Use when starting a new project with Next.js recommended defaults, Drizzle + PostgreSQL, Better Auth, route group separation, custom tokens, Phosphor Icons, and SEO foundations.
---

# MoBrain Next.js Full-Stack Bootstrap (`mo-arch-init`)

Bootstrap every new website/app with solid architecture, locked product truth, and locked visual direction before writing feature code.

## Prerequisites & Research

1. Read [architecture-blueprint.md](./references/architecture-blueprint.md) and [design-md-template.md](./references/design-md-template.md).
2. Coordinate across departments: read `mo-design-system`, `mo-design-signature`, `mo-design-motion`, `mo-fe-ia-nav`, `mo-fe-dashboard`, `mo-seo-tech`, `mo-seo-content`, `mo-mkt-copy`, `mo-arch-backend`, and `mo-sec-shield`.
3. For any package outside `config/approved-stack.json` (e.g., rich-text editor, storage SDK, email provider), run `mo-research-pkg` first.

## Bootstrap Sequence (Execute in Order)

### 1. Align & Lock Durable Truth (`PRODUCT.md`)
- If requirements have open forks (business model, entities, auth roles, AR/EN languages, public vs. admin pages), run `mo-grill`.
- Write `PRODUCT.md` at the project root using the template in [design-md-template.md](./references/design-md-template.md).

### 2. Lock Visual Direction (`DESIGN.md`) & Inspect Any Reference
- If the user provides a URL, screenshot, or `.zip`, inspect it first at `1440×900` and `390×844` so you match or surpass its lighting, contrast polarity, display scale, and craft (optionally capture via `mo-taste-add` / `mo-ingest`).
- Choose one intentional direction from `mo-design-system` and write `DESIGN.md` **before** scaffolding UI components.

### 3. Two-Phase Build Discipline (Never Sacrifice Visual Craft for Backend Speed)
- **Phase 1 — Visual Gravity & Hero Cold Sign-Off**: After scaffolding Next.js + `app/globals.css`, generate bespoke studio visuals into `public/images/` (using `image-generator` if the client didn't supply imagery), build the **Navbar + `100svh` Living Hero + core Homepage showcase** with active `mo-design-signature` + `mo-design-motion` choreography, and visually inspect live screenshots at `1440×900` and `390×844` (+ RTL). Do NOT scaffold secondary/admin routes until the homepage Hero passes cold visual inspection (`mobrain-art-director`).
- **Phase 2 — Multi-Page Routes, Full-Stack DB, Admin CMS & SEO**: Complete `(site)` subpages, `db/`, `dal/`, Better Auth, `(admin)/admin/`, and Technical SEO.

### 4. Scaffold Next.js with Recommended Defaults
```bash
pnpm create next-app@latest <project-name> --yes
```
- `--yes` gives TypeScript, ESLint, Tailwind CSS v4, App Router, and Next.js's official `AGENTS.md` pointing to `node_modules/next/dist/docs/`.
- **Never delete Next.js's `AGENTS.md`**; read local version-matched Next.js docs in `node_modules/next/dist/docs/` for Next.js 16+ conventions (`proxy.ts`/`middleware.ts`, async `params`/`searchParams`, `cacheComponents: true` requiring `<Suspense>` around `usePathname()`/`params` reads and `"use cache"` around `DOMPurify.sanitize()`, `metadata`).

### 5. Establish Full-Stack & Route Group Architecture
Organize routes cleanly per [architecture-blueprint.md](./references/architecture-blueprint.md) and `mo-arch-backend`:
- `app/(site)/` (or `app/[locale]/(site)/` when multilingual): public pages, custom Navbar & Footer, public typography/palette.
- `app/(admin)/admin/`: dedicated Admin/CMS dashboard with isolated `AppShell` (Sidebar + Command Palette + Breadcrumbs + Sonner).
- `db/`: PostgreSQL + `drizzle-orm` schema (`users`, domain entities, `site_seo_settings`, `page_seo_meta`, `redirects`).
- `dal/`: `import "server-only"` queries returning narrow DTOs.
- `lib/auth.ts`: `better-auth` setup with typed session helpers and role guards (`admin` / `editor` / `user`).
- `lib/env.ts` & `lib/validations/`: Zod-validated env vars and shared input schemas.

### 6. Install Approved UI & UX Stack
```bash
pnpm add drizzle-orm postgres zod better-auth server-only @phosphor-icons/react @tanstack/react-table sonner react-hook-form @hookform/resolvers nuqs @next/third-parties
pnpm add -D drizzle-kit tsx
pnpm dlx shadcn@latest init -t next -d --rtl --yes
# Set "iconLibrary": "phosphor" in components.json BEFORE adding components
```
*(Add `next-intl` for multilingual routing, `lenis` + `motion` / `gsap` on `(site)/` per `DESIGN.md` Motion Profile.)*
- Apply MoBrain's non-generic `:root` / `.dark` custom tokens from `mo-fe-dashboard` (`custom-tokens-preset.md`).
- Add core shadcn primitives: `button`, `dialog`, `sheet`, `alert-dialog`, `dropdown-menu`, `table`, `input`, `textarea`, `select`, `badge`, `tooltip`, `skeleton`, `sidebar`, `command`, `tabs`.

### 7. Verify Baseline
- Run `pnpm typecheck` (`npx tsc --noEmit`), `pnpm build`, and `npx mobrain lint . --strict`.
- Only proceed to feature sprints once the baseline builds and lints cleanly.
