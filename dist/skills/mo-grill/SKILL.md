---
name: mo-grill
description: Relentless alignment interview skill. Use before starting a new project, dashboard, or complex feature when requirements have ambiguities, architectural forks, or unspoken design preferences. Produces PRODUCT.md and GLOSSARY.md.
---

# MoBrain Alignment Grilling (`mo-grill`)

Most AI failures come from misalignment, not syntax errors. Before writing architecture or UI code on a non-trivial request, interview the owner to resolve every branch of the design tree.

## Interview Rules

1. **Explore First**: Never ask questions whose answers already exist in the repo (`package.json`, schema, `PRODUCT.md`, `DESIGN.md`). Inspect the codebase first.
2. **One Question at a Time**: Walk down the dependency tree one branch per turn (Domain & Goal -> Users & Roles -> Core Entities & Flows -> Tech/Infra Forks -> Design & SEO Constraints).
3. **Always Provide a Recommended Answer**: Prefix the strongest default with `(Recommended)` and give a crisp 1-sentence reason so the owner can move fast.
4. **Use Interactive Selection When Available**: Use `ask_question` (when available) or clean numbered options.
5. **Know When to Stop**: Stop as soon as remaining choices are trivial implementation details that don't affect UX, data model, or visual direction.

## Required Outputs

Once aligned, write or update two lightweight durable docs at the project root (unless the project already tracks them elsewhere):

1. **`PRODUCT.md`**:
   - Product purpose & target audience
   - User roles & authentication scope
   - Core pages (public site) + Admin/CMS entities (dashboard)
   - Real data sources vs. what must never be fabricated
   - Languages & RTL requirements (`ar`, `en`, or bilingual)
   - Key non-negotiable constraints agreed during the grill
2. **`GLOSSARY.md`** (optional for tiny sites, required for multi-entity apps):
   - Exact domain terms mapped 1-to-1 to database tables, routes, and UI labels so the agent never invents inconsistent names across files.
