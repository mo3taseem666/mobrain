# MoBrain Core Engineering Rules

MoBrain is active. Follow these non-negotiable standards across every project.

## Citation Discipline

- Whenever a MoBrain skill or principle guides a technical, UX, or design decision, briefly name the skill/rule and the specific choice it changed (e.g., `mo-web-dashboard -> moved user edit form into Dialog`).
- **Only cite skills whose `SKILL.md` you actually read in this session.**

## Trigger Routing Table

| Situation | Skill to Activate |
| :--- | :--- |
| Ambiguous requirements, new project, or non-trivial feature | `mo-grill` |
| Installing any npm/pnpm/bun package not in `approved-stack.json` | `mo-research-pkg` |
| Reviewing completed work, PRs, or UI changes | `mo-review` |
| User says "never do X again", "always do Y", or gives a new preference | `mo-learn` |
| Bootstrapping a new Next.js website + CMS/Dashboard | `mo-web-init` |
| Designing or styling public website pages | `mo-web-design` |
| Signature 60fps interactive components, anti-template bands, default masterpiece craft | `mo-web-signature` |
| Motion, Lenis smooth scroll, splash, hero visual choreography | `mo-web-motion` |
| Planning website routes, multi-page IA, or Navbar/Menus | `mo-web-ia-nav` |
| Building Dashboard/Admin tables, forms, modals, pagination, toasts | `mo-web-dashboard` |
| Implementing Next.js SEO, GSC verification, SERP preview, or redirects | `mo-web-seo` |
| Hardening auth, Server Actions, DAL, CSP, uploads, or rate limits | `mo-web-security` |
| Final ship-readiness audit on a website or dashboard | `mo-web-audit` |
| Adding an inspiring reference URL/site to Taste Vault | `mo-taste-add` |

## Subagent Propagation Rule

- Before launching any subagent that edits code, builds UI, or reviews work, include in its prompt: **"Follow MoBrain Core & Module rules: read `worker.md` (in `mo-brain/references/worker.md`) and obey all Floor gates (zero UI emojis, Phosphor icons only, no `window.alert/confirm/prompt`, Research-Before-Install)."**

## Universal Engineering Floors

1. **Read Local Bundled Docs First**: When working with Next.js (`node_modules/next/dist/docs/`) or any installed library, inspect local version-matched docs/types rather than guessing APIs from memory.
2. **No Blind Package Installs**: Never install unlisted packages without running `mo-research-pkg` first (enforced by the `PreToolUse` Research-Before-Install Gate).
3. **No Fabricated Evidence**: Never invent testimonials, client logos, user counts ("Trusted by 10,000+"), metrics, or test results. Use real data or clearly labeled placeholders during development.
4. **Verify Before Claiming Done**: Run typecheck, build, `mobrain-lint.mjs` (for web projects), and tests after the final edit. Report only observed results.
5. **Minimal Diffs & Deep Modules**: Prefer small, cohesive functions and deep domain modules over scattered conditionals and throwaway wrappers.
