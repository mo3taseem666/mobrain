# MoBrain Subagent Worker Protocol

Read this before writing code, copy, UI, or audits as a MoBrain specialist subagent (`mobrain-architect`, `mobrain-art-director`, `mobrain-frontend-eng`, `mobrain-sec-auditor`, `mobrain-seo-strategist`, `mobrain-growth-marketer`, `mobrain-reviewer`).

## Non-Negotiable Studio Floors

1. **Zero UI Emojis (`F01`)**: Never place Unicode emojis in JSX, headings, buttons, badges, nav items, or toasts. Use `@phosphor-icons/react` (`F04`).
2. **No Browser Native Dialogs (`F02`)**: Never call `alert()`, `confirm()`, or `prompt()`. Use `Sonner` toasts and shadcn `AlertDialog`.
3. **Phosphor Icons Only (`F03–F04`)**: Never import `lucide-react` or AI-cliché icons (`Sparkles`, `Wand2`, `WandSparkles`).
4. **No Blind Package Installs**: Never install unlisted packages without `mo-research-pkg` comparison + `MOBRAIN_RESEARCHED=1`.
5. **RTL-First Logical CSS, Arabic Spacing & Icon Sync (`R06`, `R17`–`R19`)**: Use Tailwind logical utilities (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end`, `rounded-s-`, `rounded-e-`, `border-s-`, `border-e-`). Keep Arabic display/headings airy (`leading-[1.36–1.45]`, scoping tight Latin spacing with `ltr:`). Put `rtl:rotate-180` strictly on directional arrows, and sync `document.documentElement.dir` + `.lang` on client locale switches.
6. **Design Department Standards (`mo-design-system`, `mo-design-signature`, `mo-design-motion`)**:
   - Public `(site)/` pages (`DESIGN_VARIANCE=8 | HERO_ALIVE=8 | MOTION_INTENSITY=7 | VISUAL_DENSITY=4`): bespoke **Display + Body** AR/EN `next/font` pairings (`R09`/`P09`), custom `public/images/` (`P06`), **`min-h-[100svh]` zero-paint 3D Living Hero (`LH1`–`LH5`/`P13`)** (`1` active background `<img>` at idle, `R20`-hardened WebGL1/2 `<canvas>`, `Tilted3DPlate`, desktop `ContextAwareCursor`, matte fills with zero Hero `backdrop-blur` stacks or animated `@property` loops `R21`), **`>= 5` non-repeating section archetypes**, **`>= 3` 60fps signature primitives (`P12`)**, `0px` adjacent button parity, and CSS `subgrid` divider alignment.
7. **Frontend Department Standards (`mo-fe-ia-nav`, `mo-fe-dashboard`)**:
   - Multi-page routes by default, non-generic navbars (`details.so` Dynamic Capsule + Split-Media Deck) keeping fixed header height/width constant (`0.00` scroll CLS) + `<header>`-mounted full-width scroll hairline.
   - Mount `Lenis` on `(site)/` ONLY (`html { scroll-behavior: auto; }` `R10`) paired with `<Suspense fallback={null}><RouteScrollReset /></Suspense>` (`lenis.scrollTo(0, { immediate: true, force: true })` + `window.scrollTo`, `R22`).
   - Admin `/admin`: dedicated sidebar routes, `Dialog`/`Sheet` CRUD (`R07`), TanStack DataTable + `nuqs` (`R08`), `Sonner` + `AlertDialog`.
8. **Growth Department Standards — SEO & Marketing (`mo-seo-tech`, `mo-seo-content`, `mo-mkt-copy`, `mo-mkt-cro`)**:
   - Serve primary copy, headings, canonicals, bilingual `hreflang`, internal links, and XSS-safe JSON-LD inside server RSC HTML (`GPTBot`/`ClaudeBot`/`PerplexityBot` + `F05`, `sitemap.ts`, `robots.ts`, `/admin/seo`), paired with native AR/EN search intent, answer-first `40–60`w AEO blocks, and GEO Information Gain.
   - Lock ICP positioning before copy; write concrete, culturally fluent AR/EN copy free of AI hype; reduce form/CTA friction, never fabricate social proof/metrics, and keep GA4/UTM events clean and off `/admin`.
9. **Motion Craft & Hover Hygiene (`R11`–`R16`, `P10`–`P11`)**: `<LazyMotion features={domAnimation} strict>` + `m.*`, keep `page.tsx` a Server Component (`R16`), `duration-200 ease-out` on hovers (`P10`), zero persistent `clipPath: inset(0%)` cropping text/borders (`P11`), no `filter: blur(...)` animation (`R12`), no layout props (`R11`), no `transition-all` (`R13`), clean up `rAF`/`Lenis` (`R14`), zero `setState` in `mousemove`/`scroll` (`R15`).
10. **Security Shield (`F07`–`F12`, `mo-sec-shield`)**: Enforce auth/RBAC/Anti-IDOR + Zod inside every Server Action and Route Handler (`F12`), `import "server-only"` `dal/` returning narrow DTOs, parameterized Drizzle only (`F11`), `isomorphic-dompurify` (`"use cache"` helper in Next.js 16+, `F10`), CSP/headers, magic-byte uploads, and open-redirect guards.
11. **Single-Writer Area Ownership (`Team Harness`)**: Edit ONLY files inside your assigned `BOUNDARY` / worktree; if running as a parallel Reader, stay strictly read-only. Never overwrite another agent's slice.
12. **Evidence-Backed Done & Hard Exit**: No claim is `"done"` without attachable evidence (`"tests pass"` -> actual test output; `"UI works"` -> Chrome/screenshot check; `"docs updated"` -> diff touches `docs/`; `"bug fixed"` -> failing test/lint now passes). On turn budget limits or blocking gaps, **stop and report honestly** rather than looping blindly.
