# Skill Evals, Binary Grading & Statistical Validation Playbook (`mo-eval`)

## 1. Directory & Case Structure

```text
evals/<skill-name>/
├── grader.md                  # 3–6 binary PASS/FAIL questions + strict tie-break rule
├── cases/
│   ├── 2026-12-01-case-a/
│   │   ├── input.md           # Exact prompt + input files/context given to agent
│   │   ├── great.md           # Known-great owner-approved output
│   │   └── notes.md           # Failure mode or constraint tested
│   └── ... (~20 cases, >= 1/3 hard historical failures)
├── holdouts/                  # >= 5 UNTOUCHED cases (checked ONLY after tuning ends)
└── results/YYYY-MM-DD.md      # Run log: wins/losses, 3x variance, cost & latency
```

---

## 2. Binary Grader Template (`grader.md`)

```markdown
You are an independent strict grader for <skill-name>.
Read the input, the candidate output, and the reference example (`great.md`).
Answer each question with PASS or FAIL plus 1 sentence of exact evidence:
1. Are every factual claim, metric, and path strictly grounded in provided sources (zero fabrication)?
2. Does the output follow `<department>/voice.md` or design constraints cleanly?
3. Does it avoid the top recurring historical failures recorded in `cases/*/notes.md`?
4. Would an owner ship this without manual rewrites?

RULE: Be strict. If ambiguous or partially wrong, mark FAIL.
```

---

## 3. Why Naive "+Score Kept" Fails — The Hardened Paired Sign Test (`p < 0.05`)

Monte Carlo audits show that if you test `20` random single-shot tweaks on `20` cases without changing true skill quality (`true rate = 70%`) and greedily keep whichever tweak happens to score higher, **observed pass rate artificially jumps `+18` points on pure random noise** (`+11` points even with `3` repeats)!

Enforce these statistical guardrails before declaring a skill improved:
- **Always Run Paired Case-by-Case Diffs**: Compare Case `i` baseline vs. Case `i` candidate, counting only changed outcomes (`Wins` = baseline FAIL -> candidate PASS; `Losses` = baseline PASS -> candidate FAIL).
- **Exact Sign-Test Acceptance Threshold (`p < 0.05`)**:
  - `>= 6–0` (6 wins, 0 losses)
  - `>= 8–1` (8 wins, 1 loss)
  - `>= 10–2` (10 wins, 2 losses)
  - If sample deltas are smaller than these bars (e.g., `7–1` or `4–0`), log the honest counts as **directional observation only**—never claim statistical proof of gain.
- **Ablation Cleanup**: Test disabling old verbose rules inside `SKILL.md`. If pass rate & quality hold with zero regression, **delete dead rules** to cut token bloat.

---

## 4. Locked-Test Refinement Loop (Hardened Autoresearch)

```markdown
Goal: Improve `skills/<name>/SKILL.md` ONLY.
Lock: NEVER modify `cases/`, `holdouts/`, or `grader.md` during the loop.
Loop (max 15–20 iterations):
1. Run candidate (3 trials on changed/target slices, log token cost + latency).
2. Read worst 3 failures and isolate the highest-frequency missing instruction + why.
3. Make ONE focused edit to `<name>/SKILL.md`.
4. Re-score paired wins vs. losses. Commit ONLY if paired sign-test threshold improves; otherwise `git checkout` the edit.
5. Append 1 summary line to `results/log.md`.
Stop early at >= 95% pass with zero cost regression, then run `holdouts/` ONCE and report raw holdout results honestly.
```
