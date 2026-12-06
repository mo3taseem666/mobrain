---
name: mo-eval
description: User- and model-invoked Skill Evals & Grader framework. Builds trace-backed test suites with strict PASS/FAIL binary rubrics, blind pairwise comparison, cross-model judge calibration, paired sign-test statistics (6-0/8-1/10-2), and locked-test refinement loops.
---

# MoBrain Binary Skill Evals & Grader Framework (`mo-eval`)

Deterministic code rules belong in `scripts/mobrain-lint.mjs` (`typecheck`, `build`, regex/AST gates). For non-deterministic workflows—copywriting, SEO/AEO briefs, positioning, UI/taste critiques, and weekly team reports—never judge changes *"by feel"*. Evaluate edits systematically against real traces using strict binary rubrics.

Read [eval-and-grading-playbook.md](./references/eval-and-grading-playbook.md) before designing eval suites or tuning skills automatically.

## 6-Step Hardened Eval Pipeline

1. **Mine Real Session Traces First**:
   - Inspect the last `~20–30` actual runs (not synthetic toy prompts), mark `PASS`/`FAIL`, and list the top `3–6` recurring failures.
2. **Curate Real Cases + Locked Holdouts**:
   - Collect `~20` representative cases under `evals/<skill>/cases/<id>/` (`input.md`, `great.md`, `notes.md`) ensuring at least `1/3` are hard historical failures.
   - Lock **`>= 5` untouched holdout cases** aside (`never inspect during tuning`).
3. **Grade with Strict Binary `PASS`/`FAIL` + Blind Pairwise A/B**:
   - Use `3–6` objective yes/no rubric questions derived from real failures (`"If unsure, mark FAIL"`). Ban blurry `1–5` Likert scales.
   - For writing/design skills, pair binary checks with **blind A/B comparison** (old vs. new unlabelled).
4. **Eliminate Self-Judge Bias & Calibrate Against Yourself**:
   - Run judging on a **different model/fresh context** than the executor so the model doesn't inflate its own outputs.
   - Hand-grade `10` outputs first and tune the grader rubric until grader agrees with human judgment.
5. **Measure Spread, Cost & Paired Sign Significance (`p < 0.05`)**:
   - Run `3x` trials per case to expose variance and track **token cost + latency** beside every score.
   - Compare each case head-to-head (`baseline` vs `candidate`): only keep a skill edit when wins exceed losses cleanly (`6–0`, `8–1`, or `10–2`)—never ship noise gains from small un-paired deltas.
6. **Locked-Test Refinement Loop**:
   - If iterating autonomously, lock `cases/` and `grader.md` read-only—allow edits ONLY to the target `SKILL.md`, run ablation checks to delete dead rules, and verify final uplift once against the untouched holdout cases.
