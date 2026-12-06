# QA Department Rules (`mobrain-qa`)

- **Always**: Verify builds with `npx mobrain lint . --strict` (`52` rules), `typecheck`, `build`, Playwright/Chrome live inspection (`390px`, `768px`, `1280/1440px`, `1920px`, RTL `dir="rtl"`, live AR↔EN, `R22` scroll reset, `LCP < 1.5s`, `CLS < 0.05`, `0` errors), clean-context `mobrain-reviewer` (`contract + diff + test logs` only), and binary `PASS`/`FAIL` `mo-eval` paired sign-tests (`6–0`/`8–1`/`10–2`).
- **Never**: Suppress `Floor` rules (`F01–F15`) or ship without post-edit proof.
