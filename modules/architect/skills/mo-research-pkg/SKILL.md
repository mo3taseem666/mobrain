---
name: mo-research-pkg
description: Research-Before-Install protocol. Activate whenever considering or blocked from installing any npm/pnpm/bun package not listed in approved-stack.json, or when evaluating library choices for a website or app.
---

# Research-Before-Install (`mo-research-pkg`)

Never blindly install a library from memory or old habits. In the JS/Next.js ecosystem, packages go stale, bloat bundles, or conflict with React 19 / Next.js App Router / Edge runtimes.

## When This Triggers

- Automatically when `research-install-gate.mjs` blocks an unlisted or discouraged package.
- Proactively before adding any new dependency for rich text editing, charts, auth, file uploads, dates, animations, payments, email, or search.

## Mandatory Research Workflow

1. **Check `approved-stack.json` First**: Verify whether a MoBrain-approved package already solves the problem (e.g., `sonner`, `@tanstack/react-table`, `nuqs`, `zod`, `@phosphor-icons/react`, `better-auth`, `drizzle-orm`, `next-intl`).
2. **Search 2–3 Current Candidates** (using web search / npm / GitHub / official docs):
   Gather concrete, current facts for each candidate:
   - **Latest version & maintenance health** (last release date, active maintainers, open critical issues)
   - **Next.js App Router & React 19 compatibility** (RSC safety, `"use client"` requirements, SSR/hydration issues, Edge/Node runtime support)
   - **Bundle size & dependencies** (minified/gzipped weight, peer deps)
   - **TypeScript & RTL/a11y support** (first-class types, keyboard/RTL support for UI libs)
   - **License & pricing caveats** (MIT/Apache vs. commercial traps)
3. **Present a Concise Comparison Table**:

   | Package | Latest Version | Last Updated | Bundle Impact | Next.js / React 19 Fit | Why Pick / Skip |
   | :--- | :--- | :--- | :--- | :--- | :--- |
   | Candidate A | ... | ... | ... | ... | ... |
   | Candidate B | ... | ... | ... | ... | ... |

4. **Recommend One Winner & Proceed**:
   - State your recommendation in 1–2 sentences.
   - If running interactively and the choice has high architectural impact (e.g., Rich Text Editor, CMS, Payment provider), briefly confirm with the user; otherwise proceed with the clear winner.
   - Run the install command prefixed with `MOBRAIN_RESEARCHED=1`:
     ```bash
     MOBRAIN_RESEARCHED=1 pnpm add <chosen-package>
     ```
   - If the user wants this package permanently whitelisted across future projects, offer to add it to `<mobrain-repo>/config/approved-stack.json` via `mo-learn`.
