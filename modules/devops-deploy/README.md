# MoBrain DevOps & Deploy Module (Planned)

**Status:** `planned` (activate in `mobrain.config.json` and `module.json` once built).

## Planned Scope
- Lean production Dockerfiles (`next` standalone, non-root user, healthchecks)
- GitHub Actions CI/CD workflows & automated preview/production deploys
- Reverse proxy, TLS, zero-downtime rollouts, backups, and logging/metrics

## Activation
1. Add `rules/AGENTS.md` and `skills/*/SKILL.md` inside this directory.
2. Set `"status": "active"` in `module.json` and `mobrain.config.json`.
3. Run `npm run validate && npm run sync:all`.
