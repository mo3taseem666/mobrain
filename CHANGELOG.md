# Changelog

All notable changes to **MoBrain** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
