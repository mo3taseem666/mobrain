# Publishing MoBrain to npm & Making It Public

MoBrain is already structured as an npm-ready ESM package (`bin/mobrain.mjs`, curated `"files"` allowlist, `MIT` license, zero dependencies). While the repository is private, `"private": true` is intentionally kept in `package.json` to prevent accidental publication.

---

## Pre-Release Checklist (When Ready to Open-Source)

### 1. Check Package Name Availability on npm
Check if `mobrain` is available on the npm registry; if taken, scope it under your npm username (e.g. `@mo3taseem666/mobrain`):
```bash
npm view mobrain
```

### 2. Update `package.json`
- Remove `"private": true` (or set `"private": false`).
- If using a scoped name, update `"name": "@<scope>/mobrain"` and add:
  ```json
  "publishConfig": {
    "access": "public"
  }
  ```
- Confirm `"version"` matches the release version in `CHANGELOG.md`.

### 3. Verify Tarball Contents & Run Full CI Locally
```bash
npm run validate
npm test
npm run sync:dist
npm pack --dry-run
```
Ensure `npm pack --dry-run` only packs `bin/`, `config/`, `core/`, `modules/`, `scripts/`, `mobrain.config.json`, `README.md`, `LICENSE`, and `CHANGELOG.md`—with zero tokens, logs, or test artifacts.

### 4. Flip Repository Public & Tag Release
1. On GitHub, change repository visibility to **Public**.
2. Tag and push the release:
   ```bash
   git tag -a v1.0.0 -m "Release v1.0.0"
   git push origin main --tags
   ```

### 5. Publish to npm
```bash
npm login
npm publish --access public
```

### 6. Community Installation Commands (Once Public)
Users across harnesses will be able to run:
```bash
# Run CLI anywhere via npx
npx mobrain lint . --strict
npx mobrain sync --target project --dest .

# Or install skills directly via Vercel's Agent Skills CLI
npx skills add mo3taseem666/mobrain
```
