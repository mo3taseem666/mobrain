# MoBrain

[![npm version](https://img.shields.io/npm/v/mobrain?label=npm%20%7C%20mobrain&color=cb3837)](https://www.npmjs.com/package/mobrain)
[![MoBrain CI](https://github.com/mo3taseem666/mobrain/actions/workflows/ci.yml/badge.svg)](https://github.com/mo3taseem666/mobrain/actions/workflows/ci.yml)
[![GitHub Release](https://img.shields.io/github/v/release/mo3taseem666/mobrain?label=release&color=2563eb)](https://github.com/mo3taseem666/mobrain/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)

> **[الوثائق الكاملة بالعربية (Full Arabic Documentation)](./docs/README.ar.md)** | **[npm Package](https://www.npmjs.com/package/mobrain)** | **[Releases](https://github.com/mo3taseem666/mobrain/releases)**

**MoBrain** is a modular, **agent-agnostic Personal Engineering & Taste Brain** for AI coding tools. It turns architectural discipline, anti-AI-slop design standards, zero-lag motion performance, Next.js production security, dashboard UX laws, Arabic/English RTL-first engineering, and technical SEO into a **Single Source of Truth** synced to **Claude Code**, **Cursor**, **OpenAI Codex**, **Windsurf**, **GitHub Copilot**, **Google Antigravity**, and **`skills.sh`**.

---

## Why MoBrain?

Standard markdown prompts alone decay over long coding sessions—agents fall back to generic AI tropes (emojis in UI, purple gradients, eyebrow pills, `window.confirm`, inline dashboard forms, single-page cramming, and blind package installs).

MoBrain enforces quality with a **3-Layer Defense Architecture**:

```mermaid
flowchart TD
    SSOT["MoBrain Monorepo (Single Source of Truth)"]
    SSOT --> CORE["core/ (Team Brain + mo-ingest + mo-grill + mo-learn)"]
    SSOT --> ARCH["modules/architect/ (Stack + Drizzle + API Contracts)"]
    SSOT --> DESIGN["modules/design/ (Brand DNA + Living Hero + Motion)"]
    SSOT --> FE["modules/frontend/ (Multi-Page IA + /admin + SEO)"]
    SSOT --> SEC["modules/security/ (Auth/RBAC + DAL + OWASP)"]
    SSOT --> QA["modules/qa/ (mobrain-reviewer + 4-Viewport Audit)"]
    SSOT --> FUTURE["modules/{devops-deploy,ai-agents,mobile}/"]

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
| **Claude Code** | `npx mobrain install --claude` | `.claude/skills/`, `.claude/agents/` (5 specialists), `CLAUDE.md`, `PreToolUse` Bash install gate, & linter |
| **Cursor** | `npx mobrain install --cursor` | `.cursor/rules/mobrain-*.mdc` (`alwaysApply: true`), `.agents/skills/`, `AGENTS.md`, & linter |
| **OpenAI Codex / Universal** | `npx mobrain install --codex` *(or `npx mobrain install`)* | `.agents/skills/`, `.agents/agents/`, merged `AGENTS.md`, & `.agents/scripts/mobrain-lint.mjs` |
| **Windsurf, Copilot, OpenCode & 35+ Agents (`skills.sh`)** | `npx skills add mo3taseem666/mobrain` | All 17 modular Agent Skills (`SKILL.md` + `references/`) |
| **Google Antigravity** | `npx mobrain install --antigravity` | Modular Studio Team OS plugins (`mobrain-core`, `architect`, `design`, `frontend`, `security`, `qa`) in `~/.gemini/config/plugins/` |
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
- **Agent Skills CLI (`skills.sh`)**: `npx skills add mo3taseem666/mobrain` auto-discovers all 17 skills cleanly.
- **npm & Publishing Guide**: See [docs/publishing-npm.md](./docs/publishing-npm.md).

---

## Modules

| Module | Plugin Name | Status | Scope |
| :--- | :--- | :--- | :--- |
| `core/` | `mobrain-core` | **Active** | Master router, citation discipline, grilling (`mo-grill`), knowledge ingestion (`mo-ingest`), self-learning (`mo-learn`) |
| `modules/architect/` | `mobrain-architect` | **Active** | Next.js scaffold (`mo-arch-init`), Backend/API/Drizzle contracts (`mo-arch-backend`), Research-Before-Install (`mo-research-pkg`), `mobrain-architect` |
| `modules/design/` | `mobrain-design` | **Active** | Anti-AI-Slop design system + AR/EN RTL, Taste Vault (`0G` Material Flask), 21 `60fps` Living Hero primitives, GSAP/Lenis motion, `mobrain-art-director` |
| `modules/frontend/` | `mobrain-frontend` | **Active** | Multi-page IA & constant-height navbars, `/admin` DataTable CMS UX, Technical SEO/GSC, `mobrain-frontend-eng` |
| `modules/security/` | `mobrain-security` | **Active** | `server-only` DAL, auth+RBAC+Zod Server Actions, CSP/headers, DOMPurify, uploads, `mobrain-sec-auditor` |
| `modules/qa/` | `mobrain-qa` | **Active** | Adversarial 2-axis review (`mo-review`), 4-viewport/RTL + Lighthouse audit (`mo-qa-audit`), `mobrain-reviewer` |
| `modules/devops-deploy/` | `mobrain-devops-deploy` | Planned | Docker, CI/CD, reverse proxies, VPS observability |
| `modules/ai-agents/` | `mobrain-ai-agents` | Planned | LLM SDKs, structured outputs, evals, multi-agent workflows |
| `modules/mobile/` | `mobrain-mobile` | Planned | React Native / Expo & Flutter, RTL mobile ergonomics |

---

## Skills Index

### `core/` (Team OS Brain & Knowledge Pipeline)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-brain` | Router | Master Studio Team OS trigger routing + `worker.md` contract propagation |
| `mo-grill` | User-invoked | One-question-at-a-time alignment interview -> `PRODUCT.md` + `GLOSSARY.md` |
| `mo-ingest` | User-invoked | Structured pipeline to ingest articles, URLs, and zips into MoBrain rules, primitives, or Taste Vault |
| `mo-learn` | User-invoked | Turns corrections and new preferences into permanent rules/skills + re-syncs |

### `modules/architect/` (Tech Lead · `mobrain-architect`)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-arch-init` | User-invoked | Bootstraps Next.js (`--yes` defaults), `(site)`/`(admin)` groups, Drizzle, Better Auth, `DESIGN.md` |
| `mo-arch-backend` | Model-invoked | Drizzle schemas, Server Action / Route Handler contracts, pagination, error shapes, indexing |
| `mo-research-pkg` | Model-invoked | Evaluates 2–3 modern npm candidates before lifting the install gate |

### `modules/design/` (Art Director · `mobrain-art-director`)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-design-system` | Model-invoked | Anti-AI-Slop design system, AR/EN RTL-first typography, Taste Vault (`0A`–`0G` Material Flask) |
| `mo-design-signature` | Model-invoked | Interactive `100svh` Living Heroes (`LH1`–`LH5`) + 21 zero-paint `60fps` primitives (`#20` Mist, `#21` 3D Stage) |
| `mo-design-motion` | Model-invoked | Single-RAF Lenis + GSAP ScrollTrigger choreography, LCP-safe splash, dwell-cadence pinned scenes |
| `mo-taste-add` | User-invoked | Distills visual DNA from an inspiring URL/screenshot into `taste-vault.md` |

### `modules/frontend/` (Frontend Engineer · `mobrain-frontend-eng`)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-fe-ia-nav` | Model-invoked | Multi-page architecture by default + constant-height navbars & zero-bug drawers |
| `mo-fe-dashboard` | Model-invoked | Dedicated `/admin` sidebar routes, Dialog/Sheet CRUD, TanStack Table + `nuqs`, `Sonner`, `AlertDialog` |
| `mo-fe-seo` | Model-invoked | Next.js Metadata API, `sitemap.ts`, `robots.ts`, JSON-LD, `/admin/seo` GSC/GA4 + SERP Preview |

### `modules/security/` (Security Auditor · `mobrain-sec-auditor`)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-sec-shield` | Model-invoked | `server-only` DAL, auth+RBAC+Zod Server Actions, CSP/headers, DOMPurify, safe uploads, rate limiting |

### `modules/qa/` (QA Reviewer · `mobrain-reviewer`)
| Skill | Mode | Purpose |
| :--- | :--- | :--- |
| `mo-review` | User-invoked | Deterministic lint + fresh-context two-axis review (`mobrain-reviewer`) |
| `mo-qa-audit` | User-invoked | 3-layer pre-delivery audit: `mobrain lint --strict` + 4-viewport/RTL + Lighthouse trace |

---

## CLI Reference (`bin/mobrain.mjs`)

```bash
mobrain install                         # Install .agents/skills, linter, & AGENTS.md in current project
mobrain install --claude                # Install for Claude Code (.claude/skills, CLAUDE.md, agents, & Bash hook)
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
- **[Studio Team OS Architecture](./docs/team-os.md)** — How MoBrain works as a 6-department studio team with bounded specialists and `mo-ingest`
- **[Departments Guide](./docs/departments-guide.md)** — Deep dive into `architect`, `design`, `frontend`, `security`, and `qa` responsibilities
- **[Creating New Modules](./docs/creating-modules.md)** — How to scaffold, validate, and activate new modules
- **[Publishing to npm & Public OSS](./docs/publishing-npm.md)** — Checklist for going public and publishing on npm

---

## License

[MIT](./LICENSE)
