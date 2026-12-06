---
name: mo-review
description: Two-axis adversarial code and UI review. Use after implementing a feature, before committing, or before shipping to verify MoBrain Standards compliance and Spec fidelity.
---

# MoBrain Two-Axis Review (`mo-review`)

Review completed work objectively by splitting verification into deterministic checks plus a fresh-context review.

## Execution Sequence

### 1. Deterministic Static Gate
Run `mobrain-lint.mjs` if any frontend, Next.js, TypeScript, or CSS files are in scope:
```bash
npx mobrain lint <project-dir> --strict
# Or using a project-local / synced copy:
# node .agents/scripts/mobrain-lint.mjs <project-dir> --strict
```
Also run the project's own checks (`pnpm typecheck` / `tsc --noEmit`, `pnpm lint`, `pnpm test`, `pnpm build` as applicable).

### 2. Fresh-Context Subagent Review
Invoke the `mobrain-reviewer` subagent (or a fresh review subagent following `modules/qa/agents/mobrain-reviewer.md` alongside specialist `mobrain-art-director` / `mobrain-sec-auditor` as needed) with:
- Scope of changed files (`git diff` or created paths)
- Path to `PRODUCT.md` and `DESIGN.md` (if present)
- Static lint output from Step 1

The reviewer evaluates two strictly separated axes so neither pollutes the other:
- **Axis 1 — MoBrain Standards**: Floor/Reflex/Finish rules, Anti-AI-Slop tells, RTL logical CSS, Dashboard Modal/Table/Route laws, SEO/GSC completeness, and code simplicity.
- **Axis 2 — Spec Fidelity**: Every requested feature, route, form field, validation rule, and edge case works without silent omissions.

### 3. Resolution Loop
- Fix **all P0** findings unconditionally.
- Fix **all P1** findings unless an explicit documented exception exists (with `// mobrain-ignore: <ID> <reason>` only for Reflex rules).
- Re-run verification commands after the final edit before reporting `PASS`.
