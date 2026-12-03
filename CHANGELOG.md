# Changelog

All notable changes to **MoBrain** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2026-12-03

### Added
- **New `mo-web-security` Skill + 3 Security Reference Playbooks**:
  - `dal-auth-server-actions.md`: `import "server-only"` Data Access Layer (`dal/`), narrow DTO projections, and `runProtectedAction()` enforcing Auth + RBAC + Anti-IDOR + Zod inside every Server Action (defense beyond `middleware.ts` / `CVE-2025-29927`).
  - `headers-csp-uploads-ratelimit.md`: Hardened `next.config.ts` headers + CSP, magic-byte upload verification (blocking raw `.svg` uploads), `isSafeRelativePath()` open-redirect prevention, and rate limiting.
  - `owasp-nextjs-checklist.md`: Production sign-off security checklist.
- **12 New Mechanical Lint Rules (`scripts/mobrain-lint.mjs` -> 33 rules total)**:
  - **6 Security Floor Rules (`F07`–`F12`, Exit `2`)**: `F07-NO-HARDCODED-SECRETS`, `F08-NO-PUBLIC-ENV-SECRETS`, `F09-NO-UNSAFE-EVAL`, `F10-UNSAFE-DANGEROUS-HTML`, `F11-RAW-SQL-INTERPOLATION`, `F12-SERVER-ACTION-NO-AUTH-OR-ZOD`.
  - **5 Zero-Lag Performance Reflex Rules (`R12`–`R16`)**: `R12-ANIMATE-BLUR-FILTER`, `R13-TRANSITION-ALL-SLOP`, `R14-RAF-OR-LENIS-NO-CLEANUP`, `R15-STATE-IN-HIGH-FREQ-LISTENER`, `R16-CLIENT-PAGE-BLOAT`.
  - **1 Motion Bundle Finish Check (`P05`)**: `P05-FULL-MOTION-IMPORT` (encouraging `<LazyMotion features={domAnimation} strict>` + `m.*`).
- **Approved Stack Security Updates**: Approved `server-only` and `isomorphic-dompurify`; blocked `crypto-js` and `jsonwebtoken` with modern alternatives.

### Improved
- **Zero-Lag Motion & Resilience**: Enforced Server Component `page.tsx` purity, `<LazyMotion>` (~4.6 KB), `next/dynamic` WebGL splitting, `error.tsx`/`global-error.tsx`/`not-found.tsx`/`api/health`, and Lighthouse + Chrome DevTools Performance Trace + live security header/auth gates in `mo-web-audit`.

## [1.1.0] - 2026-12-03

### Added
- **New `mo-web-motion` Skill + 4 Reference Playbooks**:
  - `lenis-and-scroll-sync.md`: Production Lenis v1.3+ provider, single-RAF GSAP ScrollTrigger sync, `html { scroll-behavior: auto; }`, drawer/modal pause, and `/admin` isolation.
  - `splash-and-hero-choreography.md`: Zero-Veil Instant LCP vs. Session-Gated 10-column shutter splash (`<= 1.4s`), spring mouse parallax + scroll zoom, `mix-blend-mode: hue` artwork tinting, and low-power interactive WebGL1 GLSL shaders (`24/30fps` cap + `IntersectionObserver`).
  - `scroll-scenes-and-microinteractions.md`: Emil Kowalski easing/duration tokens, Arabic-safe `clip-path` masked line reveals, pinned horizontal scroll tracks, zero-rerender floating progress HUDs, physics `MagneticButton`s, and CSS grid accordions.
  - `performance-motion-budget.md`: Core Web Vitals budget (`LCP < 1.5s`, `CLS < 0.05`, `INP < 100ms`, `60fps`) and mobile downgrade rules.
- **Taste Vault Benchmarks**: Added live-inspected DNA breakdowns for `moataseem.com` and `p-perfect.moataseem.com`, plus the *Swiss Architectural Editorial* direction & Motion Profile pairing table.
- **3 New Mechanical Motion Lint Rules (`scripts/mobrain-lint.mjs` -> 21 rules total)**:
  - `R10-LENIS-SMOOTH-SCROLL-CONFLICT`, `R11-LAYOUT-THRASH-ANIMATION`, and `P04-ANIMATION-MISSING-REDUCED-MOTION`.
- **Approved Stack Motion Updates**: Approved `lenis`, `gsap`, `@gsap/react`, `motion`, `framer-motion`; blocked deprecated `@studio-freight/lenis`, `@studio-freight/react-lenis`, and `aos`.

### Improved
- **Arabic Display Craft**: Added `paint-order: stroke fill` for outlined Arabic headings, global Arabic `letter-spacing: 0` reset, and BiDi isolation.
- **Zero-Bug Navbar & Browser Audit**: Enforced GPU-only drawer transitions, mutually exclusive & viewport-clamped (`390px`) popovers, and Playwright-style `range.getClientRects()` text-clipping checks.

## [1.0.0] - 2026-12-03

### Added
- **Unified Monorepo & CLI (`bin/mobrain.mjs`)**: Zero-dependency Node.js (>=22) CLI supporting `sync`, `lint`, `validate`, and `doctor`, plus multi-agent export targets (`antigravity`, `project`, `portable`).
- **Core Module (`core/` -> `mobrain-core`)**:
  - Lean always-on rules (`core/rules/AGENTS.md`) with citation discipline and subagent propagation (`worker.md`).
  - `SessionStart` and `PreToolUse` (`research-install-gate.mjs`) lifecycle hooks backed by `config/approved-stack.json`.
  - Fresh-context two-axis reviewer agent (`mobrain-reviewer.md`).
  - 5 core skills: `mo-brain`, `mo-grill`, `mo-research-pkg`, `mo-review`, `mo-learn`.
- **Websites Module (`modules/websites/` -> `mobrain-websites`)**:
  - 7 specialized skills (`mo-web-init`, `mo-web-design`, `mo-web-ia-nav`, `mo-web-dashboard`, `mo-web-seo`, `mo-web-audit`, `mo-taste-add`) with deep `references/` covering Next.js recommended defaults, Drizzle + Better Auth, First & Second-Order Anti-AI-Slop, AR/EN RTL-first logical CSS & typography, Phosphor Icons, Multi-page IA & bespoke zero-bug Navbars, Dashboard UX laws (`shadcn/ui` Custom Tokens, TanStack Table, `nuqs`, Modals/Sheets, `Sonner`, `AlertDialog`), Technical SEO + `/admin/seo` GSC & Redirects, and Taste Vault.
- **Mechanical Linter (`scripts/mobrain-lint.mjs`)**: 18 deterministic checks across `Floor` (`F01`–`F06`), `Reflex` (`R01`–`R09`), and `Finish` (`P01`–`P03`) tiers.
- **Planned Module Scaffolds**: `backend-apis`, `devops-deploy`, `security-testing`, `ai-agents`, `mobile`.
- **Documentation, Tests & CI**: Comprehensive English & Arabic docs (`docs/`), fixture-backed test suite (`tests/run-tests.mjs`), MIT `LICENSE`, `CONTRIBUTING.md`, and `.github/workflows/ci.yml`.
