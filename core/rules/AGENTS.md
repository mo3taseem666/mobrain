# MoBrain Core Rules

## Permissions
- **Always**: Cite read skills briefly (`skill -> decision`); read `worker.md` & pass Floor gates (zero UI emojis, Phosphor icons only, no `alert/confirm/prompt`, Research-Before-Install) to subagents; inspect local versioned docs (`node_modules/next/dist/docs/`) before coding; verify with typecheck, build, `npx mobrain lint . --strict`, and tests before reporting done.
- **Ask first**: Unclear scope/architecture forks -> run `mo-grill`; installing unlisted packages -> run `mo-research-pkg`.
- **Never**: Invent testimonials, user counts, or metrics; cite unread skills; bypass security checks or tests.

## Routing Index (`task|skill`)
`amiguous/new feature|mo-grill`, `install pkg|mo-research-pkg`, `review/PR|mo-review`, `user rule/correction|mo-learn`, `init Next.js app|mo-web-init`, `public design/RTL|mo-web-design`, `living hero/60fps signature showcase|mo-web-signature`, `Lenis/GSAP/Motion|mo-web-motion`, `pages/routes/navbar|mo-web-ia-nav`, `admin/CMS/tables|mo-web-dashboard`, `SEO/GSC/sitemap|mo-web-seo`, `auth/DAL/CSP|mo-web-security`, `pre-ship audit|mo-web-audit`, `save taste URL|mo-taste-add`.
