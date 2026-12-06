# Creating & Activating New Modules

MoBrain scaffolds three future modules under `modules/`:
- `modules/devops-deploy`
- `modules/ai-agents`
- `modules/mobile`

*(Note: Backend Architecture & API Contracts live in `modules/architect` (`mo-arch-backend`), and Security Engineering lives in `modules/security` (`mo-sec-shield`). Optional specialist subagents can also be declared under `agents/*.md` and validated automatically via `npm run validate`.)*

---

## Step-by-Step Activation Guide

1. **Design the Module Rules (`modules/<name>/rules/AGENTS.md`)**:
   - Plain Markdown (NO YAML frontmatter), strictly under **6 KB**.
   - Keep it lean: state hard Floors, key design principles, and a routing table pointing to your skills.

2. **Add Focused Skills (`modules/<name>/skills/<skill-name>/SKILL.md`)**:
   - Use YAML frontmatter where `name` matches `<skill-name>` exactly and `description` states clearly when an agent should trigger it.
   - Keep `SKILL.md` under **300 lines**; move checklists, templates, and deep patterns into `./references/*.md`.

3. **Configure `modules/<name>/module.json`**:
   - Set `"status": "active"`.
   - Ensure `plugin` uses only Antigravity-supported fields (`name`, `displayName`, `description`, `version`, `author`, `repository`, `suggestedPrompts` up to 3).

4. **Enable in `mobrain.config.json`**:
   - Change `"status": "planned"` to `"status": "active"` for `<name>`.

5. **Optional — Add Mechanical Lint Rules & Tests**:
   - Add domain checks to `scripts/mobrain-lint.mjs` (guarded by file extensions or `--mode`).
   - Add positive and negative test cases to `tests/run-tests.mjs`.

6. **Validate, Test, & Sync**:
   ```bash
   npm run validate && npm test && npm run sync:all
   ```
