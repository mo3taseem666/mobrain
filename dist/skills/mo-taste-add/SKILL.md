---
name: mo-taste-add
description: User-invoked skill to capture and distill the design DNA of an inspiring reference website (URL or screenshot) into MoBrain's Taste Vault (taste-vault.md) and re-sync plugins.
---

# Add Reference to Taste Vault (`mo-taste-add`)

Grow MoBrain's personal visual library whenever you find a website whose design, layout, navbar, or dashboard craft matches your taste.

## Workflow

1. **Inspect the Reference**:
   - Accept a URL (or screenshot / description) from the owner.
   - If given a URL, open or extract it using available tools (live browser screenshot/DOM inspection, Playwright/Chrome DevTools MCP, or web extraction) to observe **actual** layout, typography, colors, navbar behavior, and spacing—never guess from memory.
2. **Distill Its Design DNA** (never copy brand copy or logos—extract structural & craft principles):
   - **School Fit**: Which MoBrain direction it aligns with (or custom traits).
   - **Hero DNA**: Composition, text-to-visual ratio, above-the-fold anchor, CTA placement.
   - **Navbar DNA**: Archetype, link count, dropdown/drawer behavior, height & border treatment.
   - **Typography & Palette**: Display/body contrast, canvas tone vs. ink contrast, accent restraint.
   - **Section Cadence & Motion**: How sections vary rhythm without repeating 3-card grids; motion discipline.
   - **What to Avoid Copying Blindly**: Any site-specific quirk that shouldn't leak into client work.
3. **Append to Taste Vault**:
   - Edit `<mobrain-repo>/modules/websites/skills/mo-web-design/references/taste-vault.md`, inserting the concise structured entry right below `<!-- TASTE_VAULT_CUSTOM_ENTRIES -->`.
4. **Validate & Sync**:
   ```bash
   cd <mobrain-repo> && npm run validate && npm run sync:all
   ```
5. **Confirm**: Briefly show the owner the saved entry and confirm it is now live across synced plugins.
