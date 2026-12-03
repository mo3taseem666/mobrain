# Lifecycle Hooks & Approved Stack Gate

MoBrain uses dual-protocol lifecycle hooks (`core/hooks/hooks.json` for Antigravity, plus `.claude/settings.json` / `dist/claude-plugin/hooks/hooks.json` for Claude Code) so engineering discipline stays active automatically across turns.

---

## 1. `SessionStart` Hook (`session-start.mjs`)

Runs once when a new Antigravity agent session begins, injecting a lightweight `systemMessage` step reminding the agent that MoBrain Core is active, to cite applied skills briefly, pass `worker.md` to subagents, research unlisted dependencies, and run `npx mobrain lint . --strict` before finishing website work.

---

## 2. `PreToolUse` Research-Before-Install Gate (`research-install-gate.mjs`)

Intercepts shell command tool calls before execution across **both** **Antigravity** (`run_command` via `toolCall.args.CommandLine`) and **Claude Code** (`Bash` via `tool_input.command`) whenever a package installation command is detected (`npm i|install|add`, `pnpm add`, `yarn add`, `bun add|install` with explicit package targets). Returns native allow/deny JSON (`{ decision }` for Antigravity; `{}` / `hookSpecificOutput.permissionDecision` for Claude Code).

### Smart Gate Behavior

| Scenario | Hook Decision | Explanation |
| :--- | :--- | :--- |
| Bare `pnpm install`, `npm ci`, `npm install --frozen-lockfile` | **`allow`** | Restoring existing `package.json` lockfiles never blocks. |
| All requested packages exist in `config/approved-stack.json` (`approved`) | **`allow`** | Pre-vetted MoBrain stack (`next`, `drizzle-orm`, `better-auth`, `server-only`, `isomorphic-dompurify`, `jose`, `next-themes`, `date-fns`, `@phosphor-icons/react`, `lenis`, `gsap`, `motion`, etc.) passes seamlessly. |
| Any package is listed under `discouraged` (e.g., `moment`, `sweetalert2`, `lucide-react`, `next-auth`, `axios`, `@studio-freight/lenis`, `aos`, `crypto-js`, `jsonwebtoken`) | **`deny`** | Explains why the package is discouraged and names the approved MoBrain alternative. |
| Any package is unlisted in `approved-stack.json` | **`deny`** | Instructs the agent to run `mo-research-pkg` first (check latest release, bundle footprint, Next.js/React 19 compatibility, compare 2–3 alternatives) before re-running with `MOBRAIN_RESEARCHED=1`. |
| Command is prefixed with `MOBRAIN_RESEARCHED=1` | **`allow`** | Unlocks installation once research comparison has been completed. |

---

## 3. Customizing `config/approved-stack.json`

Edit `config/approved-stack.json` to add new pre-vetted packages (exact names or trailing `*` scope wildcards like `@radix-ui/*`) or expand `discouraged` entries with reasons and preferred replacements. Always run:

```bash
npm run validate && npm test && npm run sync:all
```

so the bundled copies inside synced Claude Code hooks (`.claude/hooks/approved-stack.json`) and Antigravity plugins (`~/.gemini/config/plugins/mobrain-core/hooks/approved-stack.json`) stay current.
