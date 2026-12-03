---
name: mo-brain
description: Master router and citation protocol for MoBrain. Use to orient any engineering session, route work to the right Core or Module skill, propagate standards to subagents via worker.md, and enforce MoBrain discipline.
---

# MoBrain — Master Engineering Router

MoBrain is the owner's unified engineering and visual taste brain. Rather than guessing defaults, route every phase of work through the appropriate skill and enforce quality mechanically.

## Invocation Model

- **User-invoked orchestrators** (run when requested or at key lifecycle boundaries): `mo-grill`, `mo-review`, `mo-learn`, `mo-web-init`, `mo-web-audit`, `mo-taste-add`.
- **Model-invoked disciplines** (activate automatically whenever the task touches their domain): `mo-research-pkg`, `mo-web-design`, `mo-web-motion`, `mo-web-ia-nav`, `mo-web-dashboard`, `mo-web-seo`, `mo-web-security`.

## Trigger Table

| Trigger Condition | Skill | Notes |
| :--- | :--- | :--- |
| New project or ambiguous requirements | `mo-grill` | Ask one question at a time; write `PRODUCT.md` |
| Installing any package outside `approved-stack.json` | `mo-research-pkg` | Compare 2–3 modern options before `MOBRAIN_RESEARCHED=1` |
| Reviewing diffs, PRs, or finished tasks | `mo-review` | Runs `mobrain-lint` + `mobrain-reviewer` |
| Owner states a new rule, ban, or preference | `mo-learn` | Updates `<mobrain-repo>` + re-syncs |
| Bootstrapping a Next.js website + CMS/Dashboard | `mo-web-init` | Sets up Next.js defaults, `(site)/(admin)`, Drizzle, Auth |
| Designing/styling public marketing or content pages | `mo-web-design` | Enforces Anti-AI-Slop, Phosphor Icons, RTL-first |
| Lenis smooth scroll, GSAP/Motion, splash, hero visual motion | `mo-web-motion` | 60fps compositor motion, single-RAF sync, LCP-safe splash |
| Structuring multi-page IA, routes, or Navbar/Menus | `mo-web-ia-nav` | Prevents single-page cramming and broken menus |
| Building Dashboard/CMS tables, forms, modals, alerts | `mo-web-dashboard` | Enforces Modal CRUD, TanStack Table, `nuqs`, `Sonner` |
| Configuring Next.js SEO, GSC, SERP preview, Redirects | `mo-web-seo` | Technical SEO + `/admin/seo` + JSON-LD + `sitemap.ts` |
| Hardening Next.js auth, Server Actions, DAL, CSP, uploads | `mo-web-security` | `server-only` DAL, auth+Zod guards, XSS/SQLi/CSP/rate limits |
| Pre-delivery website QA & visual inspection | `mo-web-audit` | Static lint + live browser check + fresh-context review |
| Capturing a reference website's design DNA | `mo-taste-add` | Analyzes URL/screenshot into `taste-vault.md` |

## Citation & Subagent Rules

1. **Brief Citation**: In your final summary (or phase report), briefly list which MoBrain skills shaped key decisions and what specifically changed because of them. Only cite skills whose `SKILL.md` you read.
2. **Subagent Propagation**: Whenever spawning a subagent that touches code or UI, start its prompt with instructions to read [worker.md](./references/worker.md) first so MoBrain Floor gates never drop across context boundaries.
3. **Verify Real Behavior**: Run `mobrain-lint.mjs` (when web files change), typecheck/build, and tests before reporting completion.
