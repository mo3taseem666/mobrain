# Publishing MoBrain to npm & Public Open-Source Distribution

MoBrain is packaged as an open-source ESM package (`bin/mobrain.mjs`, curated `"files"` allowlist including `docs/`, `MIT` license, `publishConfig.access = "public"`, and zero runtime dependencies).

---

## Release & Publication Checklist

### 1. Package Name & Manifest Status
- Package `mobrain` is live on npm: https://www.npmjs.com/package/mobrain (`npm view mobrain` returns the active published metadata and version).
- `package.json` uses `"publishConfig": { "access": "public" }` and removes `"private": true`, with `"docs/"` included so `npx mobrain validate` and `npx mobrain doctor` pass from unpacked tarballs.
- Confirm `"version"` matches across `package.json`, `mobrain.config.json`, `config/approved-stack.json`, `core/module.json`, `modules/websites/module.json`, and `CHANGELOG.md`.

### 2. Verify Tarball Contents & Run Full CI Locally
```bash
npm run validate
npm test
npm run sync:dist
npm pack --dry-run
```
Ensure `npm pack --dry-run` only packs `bin/`, `config/`, `core/`, `modules/`, `scripts/`, `docs/`, `mobrain.config.json`, `README.md`, `LICENSE`, and `CHANGELOG.md`—with zero tokens, logs, or test artifacts.

### 3. Tag Release & Public GitHub
1. Ensure repository visibility on GitHub is **Public** (`gh repo edit mo3taseem666/mobrain --visibility public --accept-visibility-change-consequences`).
2. Tag and publish a GitHub Release:
   ```bash
   git tag -a v1.3.0 -m "Release v1.3.0"
   git push origin main --tags
   ```

### 4. Publish to npm
```bash
npm login
npm publish --access public
```

### 5. Public Installation Commands
Users across harnesses can install and run MoBrain immediately via:
```bash
# Install Antigravity plugins globally (npm / GitHub)
npx mobrain install
npx github:mo3taseem666/mobrain install

# Install into the current repository (.agents/skills + AGENTS.md + linter)
npx mobrain install --project

# Lint any Next.js / React project
npx mobrain lint . --strict

# Or install skills directly across Cursor / Claude Code / Codex / Antigravity via skills.sh
npx skills add mo3taseem666/mobrain
```
