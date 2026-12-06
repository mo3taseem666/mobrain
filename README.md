# MoBrain

[![npm version](https://img.shields.io/npm/v/mobrain?label=npm%20%7C%20mobrain&color=cb3837)](https://www.npmjs.com/package/mobrain)
[![MoBrain CI](https://github.com/mo3taseem666/mobrain/actions/workflows/ci.yml/badge.svg)](https://github.com/mo3taseem666/mobrain/actions/workflows/ci.yml)
[![GitHub Release](https://img.shields.io/github/v/release/mo3taseem666/mobrain?label=release&color=2563eb)](https://github.com/mo3taseem666/mobrain/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)

> **[الوثائق الكاملة بالعربية (Full Arabic Documentation)](./docs/README.ar.md)** | **[npm Package](https://www.npmjs.com/package/mobrain)** | **[Releases](https://github.com/mo3taseem666/mobrain/releases)**

**MoBrain** is a modular, **agent-agnostic Multi-Division Digital Company OS** for AI coding and growth workflows. It unifies Software Engineering (`Architect`, `Frontend`, `Security`, `QA`), Brand/3D Design (`Design`), and Growth (`SEO/AEO/GEO`, `Marketing/CRO`)—plus ready expansion slots for `Content/Social`, `Paid Media`, `Product Strategy`, `Sales/RevOps`, `DevOps`, `AI Agents`, and `Mobile`—from a **Single Source of Truth** synced to **Claude Code**, **Cursor**, **OpenAI Codex**, **Windsurf**, **GitHub Copilot**, **Google Antigravity**, and **`skills.sh`**.

---

## Why MoBrain?

Standard markdown prompts alone decay over long coding sessions—agents fall back to generic AI tropes (emojis in UI, purple gradients, eyebrow pills, `window.confirm`, inline dashboard forms, single-page cramming, and blind package installs).

MoBrain enforces quality with a **3-Layer Defense Architecture**:

```mermaid
flowchart TD
    SSOT["MoBrain Monorepo (Single Source of Truth)"]
    SSOT --> CORE["core/ (Company OS Brain + mo-ingest + mo-grill + mo-learn)"]
    SSOT --> ENG["Engineering: {architect, frontend, security, qa}/"]
    SSOT --> DESIGN["Design: design/ (Brand DNA + Living Hero + Motion)"]
    SSOT --> GROWTH["Growth: {seo, marketing}/ (Tech+AEO+GEO + Copy+CRO)"]
    SSOT --> FUTURE["Planned Expansion: {devops-deploy, ai-agents, mobile, content-social, paid-media, product-strategy, sales-ops}/"]

    SSOT -->|"npx mobrain install --claude"| CLAUDE["Claude Code (.claude/skills + CLAUDE.md + PreToolUse Hook)"]
    SSOT -->|"npx mobrain install --cursor"| CURSOR["Cursor (.cursor/rules/*.mdc + .agents/skills)"]
    SSOT -->|"npx mobrain install --codex"| CODEX["Codex / Universal (.agents/skills + AGENTS.md + Linter)"]
    SSOT -->|"npx mobrain install --antigravity"| AGY["Antigravity Plugins (~/.gemini/config/plugins/)"]
    SSOT -->|"npx skills add mo3taseem666/mobrain"| SKILLS["skills.sh (35+ AI Coding Agents)"]

    subgraph ENFORCE ["3-Layer Enforcement"]
        L1["Layer 1: Progressive Skills + Lean Rules + Citation Discipline"]
        L2["Layer 2: Zero-Dependency Scanner (mobrain lint: 47 Floor / Reflex / Finish rules)"]
        L3["Layer 3: Dual-Protocol PreToolUse Install Gate + Fresh-Context Reviewer"]
    end

    CLAUDE --> ENFORCE
    CURSOR --> ENFORCE
    CODEX --> ENFORCE
    AGY --> ENFORCE
```

---

## Quick Start — Works With Every AI Coding Agent

| Agent / Tool | One-Command Setup | What Gets Installed |
| :--- | :--- | :--- |
| **Claude Code** | `npx mobrain install --claude` | `.claude/skills/`, `.claude/agents/` (7 specialists), `CLAUDE.md`, `PreToolUse` Bash install gate, & linter |
| **Cursor** | `npx mobrain install --cursor` | `.cursor/rules/mobrain-*.mdc` (`alwaysApply: true`), `.agents/skills/`, `AGENTS.md`, & linter |
| **OpenAI Codex / Universal** | `npx mobrain install --codex` *(or `npx mobrain install`)* | `.agents/skills/`, `.agents/agents/`, merged `AGENTS.md`, & `.agents/scripts/mobrain-lint.mjs` |
| **Windsurf, Copilot, OpenCode & 35+ Agents (`skills.sh`)** | `npx skills add mo3taseem666/mobrain` | All 21 modular Agent Skills (`SKILL.md` + `references/`) |
| **Google Antigravity** | `npx mobrain install --antigravity` | Modular Company OS plugins (`mobrain-core` + 7 division plugins) in `~/.gemini/config/plugins/` |
| **Any Terminal / CI** | `npx mobrain lint . --strict` | Zero-dependency 47-rule static audit (`Exit 2` Floor, `Exit 1` Reflex) |

### Local Development & Contributing
```bash
git clone https://github.com/mo3taseem666/mobrain.git
cd mobrain

# Validate manifests, skill line caps, AGENTS.md budgets, and doc links
npm run validate

# Run automated test suite (lint fixtures, dual hooks, CLI, sync targets, tarball)
npm test

# Sync Antigravity plugins + regenerate portable dist/skills & .claude-plugin/marketplace.json
npm run sync:all
```

### Registries & Marketplaces
- **npm Registry**: [npmjs.com/package/mobrain](https://www.npmjs.com/package/mobrain) (`npx mobrain install`, `npx mobrain lint . --strict`).
- **Claude Code Marketplace**: `.claude-plugin/marketplace.json` points directly to `./dist/claude-plugin` (including dual-protocol hooks).
- **Agent Skills CLI (`skills.sh`)**: `npx skills add mo3taseem666/mobrain` auto-discovers all 21 skills cleanly.
- **npm & Publishing Guide**: See [docs/publishing-npm.md](./docs/publishing-npm.md).

---

## Modules (`5 Divisions · 8 Active · 7 Planned`)

| Module | Plugin Name | Division | Status | Scope |
| :--- | :--- | :--- | :--- | :--- |
| `core/` | `mobrain-core` | `core` | **Active** | Master router (`mo-brain`), alignment (`mo-grill`), company ingestion & graduation (`mo-ingest`), `mo-learn` |
| `modules/architect/` | `mobrain-architect` | `engineering` | **Active** | Next.js scaffold (`mo-arch-init`), Drizzle/API contracts (`mo-arch-backend`), `mo-research-pkg`, `mobrain-architect` |
| `modules/frontend/` | `mobrain-frontend` | `engineering` | **Active** | Multi-page IA & 0-CLS navbars (`mo-fe-ia-nav`), `/admin` DataTable CMS (`mo-fe-dashboard`), `mobrain-frontend-eng` |
| `modules/security/` | `mobrain-security` | `engineering` | **Active** | `server-only` DAL, auth+RBAC+Zod actions, CSP, DOMPurify, uploads (`mo-sec-shield`), `mobrain-sec-auditor` |
| `modules/qa/` | `mobrain-qa` | `engineering` | **Active** | Clean-context review (`mo-review`), 4-viewport/RTL + Lighthouse audit (`mo-qa-audit`), binary PASS/FAIL `mo-eval`, `mobrain-reviewer` |
| `modules/design/` | `mobrain-design` | `design` | **Active** | Anti-AI-Slop + AR/EN RTL, Taste Vault (`0G` Material Flask), 21 60fps primitives, GSAP/Lenis, `mobrain-art-director` |
| `modules/seo/` | `mobrain-seo` | `growth` | **Active** | RSC AI crawlability, `sitemap`/JSON-LD, `/admin/seo` (`mo-seo-tech`), SEO+AEO+GEO strategy (`mo-seo-content`), `mobrain-seo-strategist` |
| `modules/marketing/` | `mobrain-marketing` | `growth` | **Active** | ICP positioning & bilingual copy (`mo-mkt-copy`), conversion CRO & GA4/UTM (`mo-mkt-cro`), `mobrain-growth-marketer` |
| `modules/devops-deploy/` | `mobrain-devops-deploy` | `engineering` | Planned | Docker, CI/CD, reverse proxies, VPS observability |
| `modules/ai-agents/` | `mobrain-ai-agents` | `engineering` | Planned | LLM SDKs, structured outputs, evals, multi-agent workflows |
| `modules/mobile/` | `mobrain-mobile` | `engineering` | Planned | React Native / Expo & Flutter, RTL mobile ergonomics |
| `modules/content-social/` | `mobrain-content-social` | `growth` | Planned | Editorial calendars, social distribution (X/LinkedIn/Reels), repurposing |
| `modules/paid-media/` | `mobrain-paid-media` | `growth` | Planned | Google/Meta/LinkedIn/TikTok ads, ROAS/CPA guardrails, CAPI |
| `modules/product-strategy/` | `mobrain-product-strategy` | `business` | Planned | JTBD discovery, SaaS/service pricing, PRDs, roadmap scoring |
| `modules/sales-ops/` | `mobrain-sales-ops` | `business` | Planned | Discovery scripts, AR/EN proposals/SOW, outbound, CRM hygiene |

---

## Skills Index (`21 Active Skills`)

### `core/` (Company OS Brain, Team Harness & Knowledge Pipeline)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-brain` | Router | Multi-division Company OS router, 5-Seat Team Harness (`1` writer per area + `5`-field contracts), `worker.md` |
| `mo-grill` | User-invoked | 5-Part New-Hire Brief + one-question alignment + anti-sycophancy pushback -> `PRODUCT.md` |
| `mo-ingest` | User-invoked | Ingests articles, URLs, talks, and zips into existing or newly graduated company departments |
| `mo-learn` | User-invoked | Failure-to-Harness rule+why loop, `proposed/` batch dreaming, & instant plugin re-sync |

### `modules/architect/` (`engineering` · `mobrain-architect`)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-arch-init` | User-invoked | Bootstraps Next.js (`--yes` defaults), `(site)`/`(admin)` groups, Drizzle, Better Auth, `DESIGN.md` |
| `mo-arch-backend` | Model-invoked | Drizzle schemas, Server Action / Route Handler contracts, pagination, error shapes, indexing |
| `mo-research-pkg` | Model-invoked | Evaluates 2–3 modern npm candidates before lifting the install gate |

### `modules/frontend/` (`engineering` · `mobrain-frontend-eng`)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-fe-ia-nav` | Model-invoked | Multi-page architecture by default + constant-height navbars & zero-bug drawers |
| `mo-fe-dashboard` | Model-invoked | Dedicated `/admin` sidebar routes, Dialog/Sheet CRUD, TanStack Table + `nuqs`, `Sonner`, `AlertDialog` |

### `modules/security/` (`engineering` · `mobrain-sec-auditor`)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-sec-shield` | Model-invoked | `server-only` DAL, auth+RBAC+Zod Server Actions, CSP/headers, DOMPurify, safe uploads, rate limiting |

### `modules/qa/` (`engineering` · `mobrain-reviewer`)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-review` | User-invoked | Deterministic lint + clean-context diff+contract review (`SHIP` / `FIX` / `START OVER`) |
| `mo-qa-audit` | User-invoked | 3-layer pre-delivery audit: `mobrain lint --strict` + 4-viewport/RTL + Lighthouse trace |
| `mo-eval` | User & Model | Trace-backed binary `PASS`/`FAIL` graders, cross-model judging, & `6–0 / 8–1 / 10–2` paired sign tests |

### `modules/design/` (`design` · `mobrain-art-director`)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-design-system` | Model-invoked | Anti-AI-Slop design system, AR/EN RTL-first typography, Taste Vault (`0A`–`0G` Material Flask) |
| `mo-design-signature` | Model-invoked | Interactive `100svh` Living Heroes (`LH1`–`LH5`) + 21 zero-paint `60fps` primitives (`#20` Mist, `#21` 3D Stage) |
| `mo-design-motion` | Model-invoked | Single-RAF Lenis + GSAP ScrollTrigger choreography, LCP-safe splash, dwell-cadence pinned scenes |
| `mo-taste-add` | User-invoked | Distills visual DNA from an inspiring URL/screenshot into `taste-vault.md` |

### `modules/seo/` (`growth` · `mobrain-seo-strategist`)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-seo-tech` | Model-invoked | Next.js Metadata API, RSC AI crawlability, `sitemap.ts`, `robots.ts`, JSON-LD, `/admin/seo` GSC + SERP Preview |
| `mo-seo-content` | Model & User | Bilingual AR/EN search intent, pillar-cluster internal links, AEO 40–60w answer blocks, GEO Information Gain |

### `modules/marketing/` (`growth` · `mobrain-growth-marketer`)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-mkt-copy` | Model & User | Dunford ICP positioning, non-cliché AR/EN brand copywriting, landing/email/launch blueprints |
| `mo-mkt-cro` | Model & User | Page/form/pricing conversion friction audit, `AARRR` triage, GA4/UTM events, ICE A/B test cards |

---

## CLI Reference (`bin/mobrain.mjs`)

```bash
mobrain install                         # Install .agents/skills, linter, & AGENTS.md in current project
mobrain install --divisions growth      # Install only Core + Growth (SEO & Marketing)
mobrain install --claude                # Install for Claude Code (.claude/skills, CLAUDE.md, 7 agents, & Bash hook)
mobrain install --cursor                # Install for Cursor (.cursor/rules/mobrain-*.mdc, .agents/skills, AGENTS.md)
mobrain install --codex                 # Install for OpenAI Codex (.agents/skills, AGENTS.md, & linter)
mobrain install --antigravity           # Install Antigravity plugins (~/.gemini/config/plugins/)
mobrain doctor                          # Inspect Node, active modules, installed plugins, & validation
mobrain validate                        # Verify frontmatter, byte/line budgets, JSON manifests, & links
mobrain lint <dir> --strict             # Scan UI/Next.js code (Exit 2 = Floor, Exit 1 = Strict Reflex)
mobrain sync --target portable          # Build dist/skills/ and .claude-plugin/marketplace.json
```

---

## Documentation Map

- **[الوثائق بالعربية](./docs/README.ar.md)** — Complete Arabic handbook for MoBrain
- **[Architecture](./docs/architecture.md)** — Single Source of Truth design, context budgets, & 3-layer defense
- **[CLI & Multi-Agent Sync](./docs/cli-and-sync.md)** — Every command, flag, and sync target explained
- **[Lint Rules Reference](./docs/lint-rules.md)** — All 47 `Floor` / `Reflex` / `Finish` checks & CI setup
- **[Hooks & Approved Stack](./docs/hooks-and-approved-stack.md)** — `SessionStart`, `PreToolUse` install gate, & `approved-stack.json`
- **[Multi-Division Company OS Architecture](./docs/team-os.md)** — How MoBrain operates across Engineering, Design, Growth (SEO + Marketing), & Business via `/mo-ingest`
- **[Departments Guide](./docs/departments-guide.md)** — Deep dive into all 7 active specialist departments & their deliverables
- **[Creating New Modules](./docs/creating-modules.md)** — How to scaffold, validate, and activate new modules
- **[Publishing to npm & Public OSS](./docs/publishing-npm.md)** — Checklist for going public and publishing on npm

---

## License

[MIT](./LICENSE)
