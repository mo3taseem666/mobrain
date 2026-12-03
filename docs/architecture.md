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
│   ├── agents/mobrain-reviewer.md# Fresh-context adversarial reviewer
│   └── skills/                   # Core skills (mo-brain, mo-grill, etc.)
├── modules/
│   ├── websites/                 # Phase 1 complete website + CMS/SEO module
│   └── <future-modules>/         # Planned scaffolds (backend-apis, devops-deploy, etc.)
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
- **Modular Plugin Isolation**: Each active module compiles into its own Antigravity plugin (`mobrain-core`, `mobrain-websites`). You can disable `mobrain-websites` when working on non-web repositories while keeping `mobrain-core` active everywhere.

## 3. Three-Layer Enforcement Model

1. **Behavioral Steering (`AGENTS.md` + `SKILL.md` + `worker.md`)**:
   - Citation discipline forces the agent to name which MoBrain skill shaped its choice.
   - Subagent propagation passes `worker.md` down to every spawned agent so quality never drops in delegated tasks.
2. **Mechanical Static Linting (`scripts/mobrain-lint.mjs`)**:
   - Catches objective violations (`Floor`), suspicious AI patterns (`Reflex`), and polish opportunities (`Finish`) with exact `file:line` coordinates.
3. **Lifecycle Hooks & Independent Review**:
   - `PreToolUse` intercepts `run_command` package installs before unresearched dependencies enter `package.json`.
   - `mobrain-reviewer` runs in a fresh context against `PRODUCT.md`, `DESIGN.md`, and `mobrain lint --strict` before final sign-off.
