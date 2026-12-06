---
name: mo-taste-add
description: User-invoked skill to capture and distill the design DNA of an inspiring reference website (URL, screenshot, or code archive .zip) into MoBrain's Taste Vault (taste-vault.md) and re-sync plugins.
---

# Add Reference to Taste Vault (`mo-taste-add`)

Grow MoBrain's personal visual library whenever you find a website, screenshot, or code archive whose design, layout, navbar, 3D hero, or interactive craft matches your taste. *(For general engineering/architecture articles or blog posts, pair with `mo-ingest`.)*

## Workflow

1. **Inspect the Real Reference**:
   - Accept a URL, screenshot, or uploaded `.zip` archive from the owner.
   - Inspect live pages with browser tools / extraction or read unpacked code directly (`App.tsx`, CSS tokens, shaders/canvases) so every finding reflects observed craft.
2. **Distill Its Design DNA** (never copy brand copy or logos—extract structural & craft principles):
   - **School, Polarity & Palette Tokens**: Exact surface/ink/accent contrast, dark/light polarity, border & corner-radius locks.
   - **Hero & 3D Craft**: Interactive focal stages, shaders/canvas geometry, spring physics, and pointer interaction.
   - **Navbar & Section Rhythm**: Menu archetype, scroll behavior (`0.00` CLS), asymmetric bento / pinned dwell showcase / interactive comparison/configurator flows.
   - **MoBrain Performance Hardening Delta**: Explicitly strip out any source flaws (e.g., `scroll-behavior: smooth` with `Lenis` `R10`, `backdrop-blur` stacks `R21`, un-culled canvases `R20`, blur text transitions `R12`).
3. **Append to Taste Vault & Calibrate Through Rejection**:
   - Edit `modules/design/skills/mo-design-system/references/taste-vault.md`, inserting the concise structured entry right below `<!-- TASTE_VAULT_CUSTOM_ENTRIES -->`.
   - Track BOTH **"Work I Love"** AND **"Work I Hate / Always Cut"** with a concrete 1-sentence *why* (`taste` sharpens fastest from rejection). When picking among `3–5` exploratory variants, record the winner + why the losers failed.
   - Periodically mine the last `~20` approvals/rejections to surface unspoken design rules (quoting exact evidence for each inferred rule).
   - If the reference contains a reusable 60fps UI/canvas technique, distill a hardened primitive into `modules/design/skills/mo-design-signature/references/signature-primitives-catalog.md`.
4. **Validate & Sync**:
   ```bash
   cd <mobrain-repo> && npm run validate && npm test && npm run sync:all
   ```
5. **Confirm**: Briefly summarize the saved Taste Vault entry, any extracted primitive or lint guardrail, and confirm synced plugins.
