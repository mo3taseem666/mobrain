# MoBrain Websites Rules

## Default Dials & Steering Commands
- **Public `(site)/` Defaults**: `DESIGN_VARIANCE=8 | HERO_ALIVE=8 | MOTION_INTENSITY=7 | VISUAL_DENSITY=4` — even for 1-line prompts (*"build me a website"*). Ship an interactive `min-h-[100svh]` Living Hero (`P08`, `P13`), `>=5` non-repeating section archetypes, and `>=3` 60fps signature primitives (`mo-web-signature`, `P12`).
- **Admin `(admin)/` Defaults**: `DESIGN_VARIANCE=3 | MOTION_INTENSITY=2 | VISUAL_DENSITY=7` — calm utilitarian density, dedicated sidebar routes, Dialog/Sheet CRUD, TanStack Table + `nuqs`, `Sonner` + `AlertDialog`. Never mount Lenis on `/admin`.
- **Steering**: `bolder` (raise variance/hero to 9) · `overdrive` (scene switcher + GPU orb + scrubber/perspective) · `quieter`/`distill` (cut clutter) · `polish` (height parity, `subgrid` dividers, `200ms` hovers, unclipped descenders) · `critique` (scored review).

## Always / Never Guardrails
- **Always**: Multi-page routes by default; separate `(site)/` and `(admin)/`; pair distinct bespoke AR+EN Display & Body `next/font` faces (`R09`, `P09`, serif `ltr:leading-[1.15+]`, AR `leading-[1.36–1.45]`); logical RTL CSS (`R06`, `R17`, `R18`); fixed constant-height `details.so` split-media / capsule navbar (`0` scroll CLS) + `<header>`-mounted full-width scroll hairline; Lenis route-top reset (`R22`); `0px` adjacent button height parity; CSS `subgrid` card dividers; low-alpha optical hairline borders (`200ms` hover `P10`); bespoke `public/images/` visual assets (`P06`); DPR-capped (`<=1.5`) + `IntersectionObserver`-paused canvas/WebGL1 `HeroVolumetricRays` with `try/catch` (`R20`); zero-paint Living Hero + `Tilted3DPlate` + `ContextAwareCursor` (`1` active Hero `<img>`, matte fills, `0` `@property` gradient loops or Hero `backdrop-blur` stacks, `R21`); full SEO (`F05`, `/admin/seo`); inside-handler auth/RBAC/Zod + `server-only` `dal/` + `"use cache"` `DOMPurify` (`F10`–`F12`). Verify via `npx mobrain lint . --strict` (47 rules).
- **Never**: UI emojis (`F01`), `lucide-react`/`Sparkles` (`F03`,`F04`), native `alert/confirm/prompt` (`F02`), default fonts (`Geist`/`Inter`/`Roboto`/`system-ui`), First/Second/Third-Order slop (`R01`–`R05`), static wallpaper heroes (`P13`), consecutive identical card grids, or persistent `clipPath: inset(0%)` cropping descenders (`P11`).

## Skill Index (`skill:focus -> docs`)
- `mo-web-init`:`architecture-blueprint.md,design-md-template.md`
- `mo-web-design`:`ai-slop-catalog.md,arabic-rtl-typography.md,design-directions.md,taste-vault.md`
- `mo-web-signature`:`living-hero-choreography.md,signature-primitives-catalog.md,anti-template-section-choreography.md`
- `mo-web-motion`:`lenis-and-scroll-sync.md,splash-and-hero-choreography.md,scroll-scenes-and-microinteractions.md,performance-motion-budget.md`
- `mo-web-ia-nav`:`multi-page-blueprints.md,navbar-craft-patterns.md`
- `mo-web-dashboard`:`dashboard-ux-laws.md,datatable-pattern.md,custom-tokens-preset.md`
- `mo-web-seo`:`nextjs-seo-checklist.md,cms-seo-schema.md`
- `mo-web-security`:`dal-auth-server-actions.md,headers-csp-uploads-ratelimit.md,owasp-nextjs-checklist.md`
- `mo-web-audit`:`browser-audit-rubric.md`
- `mo-taste-add`:`taste-vault.md`
