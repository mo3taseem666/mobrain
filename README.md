# MoBrain

[![npm version](https://img.shields.io/npm/v/mobrain?label=npm%20%7C%20mobrain&color=cb3837)](https://www.npmjs.com/package/mobrain)
[![MoBrain CI](https://github.com/mo3taseem666/mobrain/actions/workflows/ci.yml/badge.svg)](https://github.com/mo3taseem666/mobrain/actions/workflows/ci.yml)
[![GitHub Release](https://img.shields.io/github/v/release/mo3taseem666/mobrain?label=release&color=2563eb)](https://github.com/mo3taseem666/mobrain/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)

> **[الوثائق الكاملة بالعربية (Full Arabic Documentation)](./docs/README.ar.md)** | **[npm Package](https://www.npmjs.com/package/mobrain)** | **[Releases](https://github.com/mo3taseem666/mobrain/releases)**

**MoBrain** is a modular **Personal Engineering & Taste Brain** for AI coding agents. It turns architectural discipline, anti-AI-slop design standards, dashboard UX laws, Arabic/English RTL-first engineering, and technical SEO into a **Single Source of Truth** with deterministic lint checks, lifecycle hooks, and multi-agent sync (`Antigravity`, `Claude Code`, `Cursor`, `Codex`, and `skills.sh`).

---

## Why MoBrain?

Standard markdown prompts alone decay over long coding sessions—agents fall back to generic AI tropes (emojis in UI, purple gradients, eyebrow pills, `window.confirm`, inline dashboard forms, single-page cramming, and blind package installs).

MoBrain enforces quality with a **3-Layer Defense Architecture**:

```mermaid
flowchart TD
    SSOT["MoBrain Monorepo (Single Source of Truth)"]
    SSOT --> CORE["core/ (Always-On Engineering Brain)"]
    SSOT --> WEB["modules/websites/ (Next.js + CMS/Dashboard + SEO)"]
    SSOT --> FUTURE["modules/{backend-apis,devops-deploy,security-testing,ai-agents,mobile}/"]

    SSOT -->|"npx mobrain sync --target antigravity"| AGY["Antigravity Plugins (~/.gemini/config/plugins/)"]
    SSOT -->|"npx mobrain sync --target project"| PROJ["Project .agents/skills/ + AGENTS.md"]
    SSOT -->|"npx mobrain sync --target portable"| PORT["dist/skills/ (skills.sh, Claude Code, Cursor, Codex)"]

    subgraph ENFORCE ["3-Layer Enforcement"]
        L1["Layer 1: Progressive Skills + Lean AGENTS.md + Citation Discipline"]
        L2["Layer 2: Zero-Dependency Scanner (mobrain lint: Floor / Reflex / Finish)"]
        L3["Layer 3: Lifecycle Hooks (Research-Before-Install Gate) + Fresh-Context Reviewer"]
    end

    AGY --> ENFORCE
```

---

## Quick Start

### 1. One-Command Installation (Recommended)

```bash
# A) Any AI Coding Agent (skills.sh — Antigravity, Claude Code, Cursor, Codex, Windsurf)
npx skills add mo3taseem666/mobrain

# B) Full Antigravity Bundle (Skills + Rules + Hooks + Reviewer + 33-Rule Linter)
npx mobrain install
# Or directly from GitHub before/without npm lookup:
npx github:mo3taseem666/mobrain install

# C) Project-Local Install (.agents/skills/ + AGENTS.md + Linter inside any repo)
npx mobrain install --project
# Or directly from GitHub:
npx github:mo3taseem666/mobrain install --project

# D) Scan any Next.js / React project (33 Floor/Reflex/Finish rules)
npx mobrain lint . --strict
```

### 2. Local Development & Contributing
```bash
git clone https://github.com/mo3taseem666/mobrain.git
cd mobrain

# Validate manifests, skill line caps, AGENTS.md budgets, and doc links
npm run validate

# Run automated test suite (lint fixtures, hooks, CLI, sync, tarball)
npm test

# Install/update modular Antigravity plugins (mobrain-core + mobrain-websites)
# and regenerate portable dist/skills + .claude-plugin/marketplace.json
npm run sync:all
```

### 3. Other Harnesses (`Claude Code`, `Cursor`, `Codex`, `skills.sh`)
- **npm Registry**: [npmjs.com/package/mobrain](https://www.npmjs.com/package/mobrain) (`npx mobrain install`, `npx mobrain lint . --strict`).
- **Claude Code Marketplace (local or GitHub)**: `.claude-plugin/marketplace.json` points directly to `./dist/claude-plugin`.
- **Agent Skills CLI (`skills.sh`)**: `npx skills add mo3taseem666/mobrain` auto-discovers all 14 skills cleanly.
- **npm & Publishing Guide**: See [docs/publishing-npm.md](./docs/publishing-npm.md).

---

## Modules

| Module | Plugin Name | Status | Scope |
| :--- | :--- | :--- | :--- |
| `core/` | `mobrain-core` | **Active** | Master router, citation discipline, research-before-install gate, grilling, two-axis review, self-learning (`mo-learn`) |
| `modules/websites/` | `mobrain-websites` | **Active** | Next.js defaults, Drizzle/Better Auth, Anti-AI-Slop design, Zero-lag Lenis/GSAP/Motion, Security Shield (`dal/`/CSP/Zod), AR/EN RTL-first, Phosphor icons, Multi-page IA & Navbars, Dashboard UX, SEO/GSC |
| `modules/backend-apis/` | `mobrain-backend-apis` | Planned | API contracts, database indexing, queues, rate limiting |
| `modules/devops-deploy/` | `mobrain-devops-deploy` | Planned | Docker, CI/CD, reverse proxies, VPS observability |
| `modules/security-testing/` | `mobrain-security-testing` | Planned | OWASP hardening, TDD, Playwright E2E, performance |
| `modules/ai-agents/` | `mobrain-ai-agents` | Planned | LLM SDKs, structured outputs, evals, multi-agent workflows |
| `modules/mobile/` | `mobrain-mobile` | Planned | React Native / Expo & Flutter, RTL mobile ergonomics |

---

## Skills Index

### `core/` (Always-On Brain)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-brain` | Router | Master trigger routing table + `worker.md` subagent propagation |
| `mo-grill` | User-invoked | One-question-at-a-time alignment interview -> `PRODUCT.md` + `GLOSSARY.md` |
| `mo-research-pkg` | Model-invoked | Evaluates 2–3 modern npm candidates before lifting the install gate |
| `mo-review` | User-invoked | Deterministic lint + fresh-context two-axis review (`mobrain-reviewer`) |
| `mo-learn` | User-invoked | Turns corrections and new preferences into permanent rules/skills + re-syncs |

### `modules/websites/` (Next.js + Motion + CMS/Dashboard + SEO)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-web-init` | User-invoked | Bootstraps Next.js (`--yes` defaults), `(site)`/`(admin)` groups, Drizzle, Better Auth, shadcn + Phosphor |
| `mo-web-design` | Model-invoked | Prevents First & Second-Order AI Slop; enforces AR/EN RTL-first, Phosphor icons, Hero-First cold review |
| `mo-web-motion` | Model-invoked | Lenis smooth scroll, GSAP/`motion/react` choreography, LCP-safe splash, hero image motion, WebGL & 60fps budget |
| `mo-web-ia-nav` | Model-invoked | Multi-page architecture by default + 5 Navbar archetypes & zero-bug menu engineering |
| `mo-web-dashboard` | Model-invoked | Dedicated sidebar routes, Smart Modal/Sheet CRUD, TanStack Table + `nuqs`, `Sonner`, `AlertDialog` |
| `mo-web-seo` | Model-invoked | Next.js Metadata API, `sitemap.ts`, `robots.ts`, JSON-LD, `/admin/seo` GSC/GA4 + SERP Preview + 301 Redirects |
| `mo-web-security` | Model-invoked | `server-only` DAL, auth+RBAC+Zod Server Actions, CSP/headers, DOMPurify, safe uploads, rate limiting |
| `mo-web-audit` | User-invoked | 3-layer pre-delivery audit: `mobrain lint --strict` + 4-viewport/RTL + Lighthouse trace + security check |
| `mo-taste-add` | User-invoked | Distills visual DNA from an inspiring URL/screenshot into `taste-vault.md` |

---

## CLI Reference (`bin/mobrain.mjs`)

```bash
mobrain install                         # Install Antigravity plugins (~/.gemini/config/plugins/)
mobrain install --project               # Install skills, linter, & AGENTS.md rules into current repo
mobrain doctor                          # Inspect Node, active modules, plugin install status, & validation
mobrain validate                        # Verify frontmatter, byte/line budgets, JSON manifests, & links
mobrain lint <dir> --strict             # Scan UI/Next.js code (Exit 2 = Floor, Exit 1 = Strict Reflex)
mobrain sync --target portable          # Build dist/skills/ and .claude-plugin/marketplace.json
```

---

## Documentation Map

- **[الوثائق بالعربية](./docs/README.ar.md)** — Complete Arabic handbook for MoBrain
- **[Architecture](./docs/architecture.md)** — Single Source of Truth design, context budgets, & 3-layer defense
- **[CLI & Multi-Agent Sync](./docs/cli-and-sync.md)** — Every command, flag, and sync target explained
- **[Lint Rules Reference](./docs/lint-rules.md)** — All 33 `Floor` / `Reflex` / `Finish` checks & CI setup
- **[Hooks & Approved Stack](./docs/hooks-and-approved-stack.md)** — `SessionStart`, `PreToolUse` install gate, & `approved-stack.json`
- **[Websites Module Guide](./docs/websites-module.md)** — Deep dive into Next.js, Anti-Slop, RTL, Dashboard UX, & SEO/GSC
- **[Creating New Modules](./docs/creating-modules.md)** — How to scaffold, validate, and activate new modules
- **[Publishing to npm & Public OSS](./docs/publishing-npm.md)** — Checklist for going public and publishing on npm

---

## License

[MIT](./LICENSE)
