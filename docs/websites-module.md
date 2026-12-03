# Websites Module Guide (`modules/websites/`)

`mobrain-websites` encodes a full production methodology for building bespoke Next.js websites paired with clean Admin/CMS dashboards and Technical SEO.

---

## 1. Full-Stack & Route Group Architecture (`mo-web-init`)
- **Next.js Recommended Defaults**: Bootstrapped via `create-next-app@latest --yes` (TypeScript, ESLint, Tailwind CSS v4, App Router, bundled `AGENTS.md` docs pointing to `node_modules/next/dist/docs/`).
- **Strict Route Group Isolation**:
  - `app/(site)/` (or `app/[locale]/(site)/`) for public marketing/content routes.
  - `app/(admin)/admin/` for server-guarded Admin & CMS workspaces with isolated tokens (`custom-tokens-preset.md`).
- **Database, Auth & Validation**: PostgreSQL + **Drizzle ORM** + **Better Auth** + **Zod** shared schemas.

## 2. Anti-AI-Slop Public Design (`mo-web-design`)
- **First-Order Bans**: Unicode UI emojis (`F01`), `lucide-react` / `Sparkles` (`F03`/`F04`), Inter-only typography (`R09`), purple-to-blue gradients (`R02`), `bg-clip-text` headlines (`R03`), centered 3-card heroes, "Elevate your workflow" copy (`R05`).
- **Second-Order Bans**: Unchosen cream+terracotta, near-black+acid-green, decorative `01 / 02 / 03` badges (`R04`), eyebrow pills (`R01`), one-colored-word headlines, fake window dots.
- **4 Design Schools + Dynamic Per-Client**: Clean Editorial & Studio Craft, Precision SaaS / Product-Led, Warm Minimal & Luxury Brand, Bold Interactive & Creative Agency, or derived per client and locked inside `DESIGN.md`.
- **Hero-First Cold Review**: Hero + Navbar are built and visually verified before the remaining sections are authored.
- **AR/EN & RTL-First**: Paired Arabic/English Google Fonts (`IBM Plex Sans Arabic + Plus Jakarta Sans`, `Readex Pro + Instrument Sans`, etc.), Tailwind logical classes (`ms-/me-/ps-/pe-/start-/end-/text-start/text-end`), and `rtl:rotate-180` directional icons.

## 3. Multi-Page IA & Zero-Bug Navbars (`mo-web-ia-nav`)
- **Multi-Page By Default**: Never cram a multi-section business site into one landing page unless explicitly requested. Ship real subpages (`/about`, `/services`, `/services/[slug]`, `/blog`, `/contact`, `/privacy`, `/terms`).
- **Zero-Bug Nav Contract**: 5 distinct Navbar archetypes using ARIA Disclosure (`button[aria-expanded]`, never `role="menu"`), `usePathname()` auto-close, `Escape` + outside click dismissal, body scroll-lock, focus trap, hover-intent delay, and RTL mirroring.

## 4. Dashboard & CMS UX Laws (`mo-web-dashboard`)
- **Dedicated Sidebar Routes**: Never cram whole pages into tabs.
- **Smart Modal/Sheet CRUD Law**: Standard CRUD opens in `Dialog`/`Sheet`; only heavy rich-text article editors open in a Wide Sheet or `/admin/posts/[id]/edit`.
- **DataTable + URL Pagination**: `@tanstack/react-table` + `nuqs` (`page`, `pageSize`, `q`, `sort`), direct Phosphor row icons (`<=3`) or `DropdownMenu` (`>3`), `AlertDialog` delete confirmation, and `Sonner` toasts.

## 5. Technical SEO & Google Search Console (`mo-web-seo`)
- **`metadataBase` + `generateMetadata()`** reading `site_seo_settings` from PostgreSQL (`verification.google`, `verification.other`, canonicals, `hreflang`, OG/Twitter).
- **Dynamic `app/sitemap.ts` & `app/robots.ts`** + XSS-safe co-located JSON-LD.
- **`/admin/seo` & `/admin/seo/redirects`**: Ready-made dashboard fields for GSC, Bing, GA4, GTM, Meta Pixel, Clarity; Per-Page SEO Editor with live Desktop/Mobile Google SERP Preview; and 301/302 Redirects Manager.

## 6. Three-Layer Audit & Taste Vault (`mo-web-audit`, `mo-taste-add`)
- Pre-delivery verification runs `mobrain lint --strict`, 4-viewport + RTL browser inspection, and fresh-context `mobrain-reviewer`.
- Use `/mo-taste-add <url>` anytime to extract design DNA from inspiring sites into `taste-vault.md`.
