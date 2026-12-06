# Multi-Agent Team Harness Protocol (`team-harness-protocol.md`)

A team of agents fails the same way a single agent fails: not in the model, in the **harness between agents**. Keep intelligence parallel and mutations disciplined.

---

## 1. The 5-Seat Team Harness (`Intelligence Parallel, Actions Single-Threaded`)

| Seat | Role | Read Scope | Write / Execute Scope |
| :--- | :--- | :--- | :--- |
| **Lead** | Plans, decomposes, writes contracts, merges | Full repo + specs | `PLAN.md`, `DECISIONS.md`, final merge |
| **Reader** | Parallel exploration & research | Full repo / docs / web | **Read-only** (reports findings back to Lead) |
| **Builder** | Sole mutator per file area or git worktree/branch | Full repo + brief | Assigned `src/` or module slice (**1 writer per area**) |
| **Reviewer** | Fresh-context adversarial critique | **Contract + `git diff` + test/lint output ONLY** *(never builder chat)* | Structured critique verdict (`PASS` / `FIX` / `START OVER`) |
| **Verifier** | Mechanical & live browser gatekeeper | Repo + dev server / Chrome / CI | Runs lint, `typecheck`, `build`, Chrome trace & attaches proof |

---

## 2. Mandatory 5-Field Subagent Delegation Contract

Never delegate with a vague wish (*"work on auth"* or *"improve SEO"*). Every subagent dispatch specifies:
1. **`TASK`**: Exact objective in one concrete sentence.
2. **`OUTPUT`**: Exact return format / artifact path the Lead will merge.
3. **`TOOLS`**: Specific tools, MCP servers, or source files allowed.
4. **`BOUNDARY`**: Files/directories NOT to touch and duplicate work NOT to repeat.
5. **`DONE WHEN`**: Exact verifiable exit check (e.g., `mobrain lint . --strict` exit 0 + Chrome screenshot).

---

## 3. Shared State Files & Anti-Context-Rot Session Hygiene

- Keep multi-step coordination in **repository state files**, not lost chat history:
  - `PLAN.md`: goal, file ownership table, contract checkpoints.
  - `DECISIONS.md` *(append-only)*: locked architectural/copy decisions and rationale.
  - `PROGRESS.md`: done / in-progress / blocked status.
- **Session Reset (`HANDOFF.md`)**: Long runs suffer context rot as tool logs pile up. On handoff or after any completed major phase, summarize cleanly into `< 1` page `HANDOFF.md` (`decisions + why`, `done + left`, `key files`, `failed approaches to avoid`) and resume in a fresh session.
- **Lazy Project Memory Hygiene (`Hardened`)**: Optional brand/context files (`me.md`, `voice.md`, `facts.md`, `taste.md`) stay strictly **`< 1` page each**, loaded **lazily on-demand** only for tasks needing them (never stuffed into every generic prompt where repository studies show general context files add `>20%` token cost without boosting code success). Record only facts non-inferable from code, **date every fact**, and **NEVER store passwords, API keys, card numbers, or raw client PII/pricing in cloud-synced files**.

---

## 4. Effort Scaling, `T0 -> T3` Rollout, & Hard Exits

| Task Size | Team Topology | Effort & Exit Rule |
| :--- | :--- | :--- |
| Simple fix / lookup | `1` agent (no team) | Direct single loop with Progressive Disclosure |
| Comparison / multi-domain audit | `2–4` parallel Readers + `1` Lead | Read-only fan-out, Lead integrates |
| Multi-module build | Lead + isolated Builders (git worktree/area) + clean Reviewer + Verifier | **1 writer per file slice** |

- **Roll out gradually**: `T0` (single reliable agent + linter/tests) -> `T1` (+ clean Reviewer) -> `T2` (+ parallel Readers) -> `T3` (+ delegating Lead). Never mask a broken `T0` workflow by adding more agents.
- **Hard Exits**: Every agent loop caps max turns and retries (`stop on blocker/budget hit and report`—never spin silently).
- **Draft-First Autonomy**: Scheduled or automated workflows run in **draft mode** until the owner approves `10` consecutive runs; irreversible external actions (`send`, `pay`, `delete`, `publish`, `push`) ALWAYS require explicit user confirmation.
