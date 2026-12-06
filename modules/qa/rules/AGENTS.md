# QA Department Rules (`mobrain-qa`)

- **Always**: Verify finished builds with `npx mobrain lint . --strict` (`47` rules: `F01–F12`, `R01–R22`, `P01–P13`), `typecheck`, `build`, Playwright/Chrome live inspection (`390px`, `768px`, `1280/1440px`, `1920px`, RTL `dir="rtl"`, live AR↔EN toggle, multi-page route scroll reset `R22`, `LCP < 1.5s`, `CLS < 0.05`, `0` console/network errors), and fresh-context `mobrain-reviewer`.
- **Never**: Suppress `Floor` rules (`F01–F12`) or report checks as passing without re-running after the final edit.
