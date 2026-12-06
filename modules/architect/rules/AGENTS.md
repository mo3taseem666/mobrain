# Architect Department Rules (`mobrain-architect`)

- **Always**: Keep root `app/(site)/` and `(admin)/admin/` strictly separated; evaluate unlisted packages with `mo-research-pkg` before `MOBRAIN_RESEARCHED=1`; read local version-matched Next.js docs in `node_modules/next/dist/docs/` before coding; isolate database access inside `import "server-only"` `dal/` repositories with narrow column DTOs (`mo-arch-backend`); lock `PRODUCT.md` + `DESIGN.md` before coding features.
- **Never**: Blindly install `approved-stack.json`-discouraged packages (`axios`, `moment`, `lucide-react`, `next-auth`); delete Next.js `AGENTS.md`.
