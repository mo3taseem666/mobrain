# CLI & Multi-Agent Sync Reference

All MoBrain tooling runs with pure Node.js (`>= 22.0.0`) and zero third-party runtime dependencies via `bin/mobrain.mjs` (or directly via `npm run ...`).

---

## 1. Unified CLI (`bin/mobrain.mjs`)

### `mobrain install [options]`
Universal one-command installer wrapping `sync` with sensible defaults:
- *(default)* / `--project` — Installs skills into `<cwd>/.agents/skills/`, copies `mobrain-lint.mjs` into `<cwd>/.agents/scripts/`, and merges MoBrain rules safely into `<cwd>/AGENTS.md`.
- `--claude` — Installs `.claude/skills/`, `.claude/agents/`, `CLAUDE.md`, `.claude/hooks/research-install-gate.mjs`, `.claude/scripts/mobrain-lint.mjs`, and wires the `PreToolUse` `Bash` hook into `.claude/settings.json`.
- `--cursor` — Generates `.cursor/rules/mobrain-*.mdc` (`alwaysApply: true`), plus `.agents/skills/`, `.agents/scripts/mobrain-lint.mjs`, and `AGENTS.md`.
- `--codex` — Alias for universal project setup (`.agents/skills/` + `AGENTS.md` + linter).
- `--antigravity` — Installs active plugins (`mobrain-core`, `mobrain-architect`, `mobrain-design`, `mobrain-frontend`, `mobrain-security`, `mobrain-qa`, `mobrain-seo`, `mobrain-marketing`) under `~/.gemini/config/plugins/`.
- `--dest <path>` — Override destination directory (defaults to current working directory for project/agent targets).
- `--modules core,seo,marketing` — Install only specific modules.
- `--divisions core,engineering,design,growth` — Install active modules belonging to specific company divisions (`core` is always included).
- `--dry-run` / `--json` — Preview changes or emit JSON summary.

### `mobrain doctor [--json]`
Inspects your Node runtime, active/planned modules from `mobrain.config.json`, installed Antigravity plugins under `~/.gemini/config/plugins/`, and executes `validateRepo()`.

### `mobrain validate`
Validates the MoBrain repository itself:
- JSON syntax across `mobrain.config.json`, `config/approved-stack.json`, `module.json`, and `hooks.json`
- Antigravity `plugin.json` allowlist & `suggestedPrompts <= 3`
- `SKILL.md` YAML frontmatter (`name` matches directory, valid `description`, `<= 300` lines)
- `rules/AGENTS.md` (`no frontmatter`, `<= 6 KB`)
- Every relative `./...` markdown link inside `SKILL.md` files (and root `README.md` / `docs/*.md`) resolves on disk.

### `mobrain lint <target-dir> [options]`
Scans any Next.js / React project for MoBrain standards:
- `--strict` — Exit `1` on any `Reflex` violation (in addition to exit `2` on `Floor` violations)
- `--json` — Machine-readable JSON report (`counts`, `findings[]`, `exitCode`)
- `--mode site|dashboard|all` — Restrict scanning to public `(site)` files, `(admin)` dashboard files, or all files (default: `all`).

### `mobrain sync [options]`
Exports active modules from the repository to target agent harnesses:
- `--target project` / `--target codex` — Installs skills into `<repo-path>/.agents/skills/`, copies `mobrain-lint.mjs` into `<repo-path>/.agents/scripts/`, and updates `<repo-path>/AGENTS.md` between `<!-- MOBRAIN:START -->` and `<!-- MOBRAIN:END -->` markers without clobbering existing content (such as Next.js's built-in `AGENTS.md`).
- `--target claude --dest <repo-path>` — Builds `.claude/skills/`, `.claude/agents/`, `.claude/hooks/` + `approved-stack.json`, `.claude/scripts/mobrain-lint.mjs`, updates `CLAUDE.md`, and registers the `PreToolUse` `Bash` gate inside `.claude/settings.json`.
- `--target cursor --dest <repo-path>` — Generates `.cursor/rules/<pluginName>.mdc` (`alwaysApply: true`) plus `.agents/skills/`, linter, and `AGENTS.md`.
- `--target antigravity` *(default for `sync`)* — Builds self-contained plugins under `~/.gemini/config/plugins/mobrain-<module>/` (override path with `--dest`). Places `hooks.json` at plugin root, bundles `approved-stack.json` inside `hooks/`, bundles `scripts/mobrain-lint.mjs`, and strips internal keys from `plugin.json`.
- `--target portable` — Generates `dist/skills/` (flat `skills.sh` format), `dist/claude-plugin/` (with `hooks/hooks.json` + dual-protocol gate), and `.claude-plugin/marketplace.json`.
- `--modules core,seo,marketing` — Sync only specific modules.
- `--divisions growth` — Sync active modules in the specified division(s) plus `core`.
- `--dry-run` — Preview sync actions without writing files.

---

## 2. Package.json Shortcuts

```bash
npm run validate    # Check repo integrity
npm test            # Run all automated node:test suites
npm run doctor      # Check health & installed Antigravity plugins
npm run sync:agy    # Install/refresh Antigravity plugins
npm run sync:dist   # Rebuild dist/ and .claude-plugin/marketplace.json
npm run sync:all    # Run both sync:agy and sync:dist
```
