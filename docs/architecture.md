# MoBrain Architecture

MoBrain is engineered as a **Single Source of Truth** monorepo that compiles down into native bundles for every major AI coding harness while guaranteeing low context overhead and deterministic quality gates.

## 1. Repository Topology

```text
mobrain/
├── bin/mobrain.mjs               # Unified npm-ready CLI entry point
├── config/approved-stack.json    # Whitelisted & discouraged npm dependencies
├── core/                         # Always-on foundational engineering module
│   ├── module.json               # Plugin manifest metadata
│   ├── rules/AGENTS.md           # Lean always-on instructions (< 6 KB)
│   ├── hooks/                    # SessionStart + PreToolUse install gate
│   └── skills/                   # Core skills (mo-brain, mo-grill, mo-ingest, mo-learn)
├── modules/
│   ├── architect/                # Stack, Next.js + Drizzle + API contracts (mobrain-architect)
│   ├── design/                   # Brand DNA, Living Hero primitives, GSAP/Lenis (mobrain-design)
│   ├── frontend/                 # Multi-page IA, bespoke navs, /admin CMS (mobrain-frontend)
│   ├── security/                 # Auth/RBAC, DAL, CSP, OWASP Next.js checks (mobrain-security)
│   ├── qa/                       # Adversarial review & 4-viewport RTL audits (mobrain-qa)
│   ├── seo/                      # Technical RSC SEO + AEO/GEO + /admin/seo (mobrain-seo)
│   ├── marketing/                # Positioning, AR/EN copy, CRO, GA4/UTM (mobrain-marketing)
│   └── <future-modules>/         # Planned (devops-deploy, ai-agents, mobile, content-social, paid-media, product-strategy, sales-ops)
├── scripts/
│   ├── mobrain-lint.mjs          # Zero-dependency static analyzer
│   ├── sync.mjs                  # Multi-target exporter (antigravity/project/portable)
│   └── validate.mjs              # Integrity checker for the repo itself
├── dist/                         # Generated portable skills.sh & Claude plugin artifacts
├── .claude-plugin/               # Claude Code marketplace pointer
└── tests/                        # Fixture apps + node:test verification suite
```

## 2. Context-Budget Discipline (Progressive Disclosure)

AI agents perform poorly when overloaded with giant system prompts. MoBrain enforces strict size boundaries validated on every run of `npm run validate`:

- **`rules/AGENTS.md` <= 6 KB (plain markdown, no frontmatter)**: Contains only non-negotiable Floors, the Trigger Routing Table, Citation Discipline, and Subagent propagation rules.
- **`SKILL.md` <= 300 lines**: Holds the actionable workflow and pointers. Deep catalogs, Drizzle schemas, CSS presets, and checklists live in `references/` and are read only when that branch of work is active.
- **Modular Division & Plugin Isolation**: Each active department compiles into its own Antigravity plugin (`mobrain-core`, `mobrain-architect`, `mobrain-design`, `mobrain-frontend`, `mobrain-security`, `mobrain-qa`, `mobrain-seo`, `mobrain-marketing`). Use `--divisions growth` or `--modules core,seo,marketing` to target just the teams relevant to your workspace.

## 3. Three-Layer Enforcement Model

1. **Behavioral Steering (`AGENTS.md` + `SKILL.md` + `worker.md`)**:
   - Citation discipline forces the agent to name which MoBrain skill shaped its choice.
   - Subagent propagation passes `worker.md` down to every spawned agent so quality never drops in delegated tasks.
2. **Mechanical Static Linting (`scripts/mobrain-lint.mjs`)**:
   - Catches objective violations (`Floor`), suspicious AI patterns (`Reflex`), and polish opportunities (`Finish`) with exact `file:line` coordinates.
3. **Lifecycle Hooks & Independent Review**:
   - `PreToolUse` intercepts `run_command` package installs before unresearched dependencies enter `package.json`.
   - `mobrain-reviewer` runs in a fresh context against `PRODUCT.md`, `DESIGN.md`, and `mobrain lint --strict` before final sign-off.
