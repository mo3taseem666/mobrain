#!/usr/bin/env node
import { readFileSync } from "node:fs";

// Drain stdin cleanly if provided so parent process never gets EPIPE.
try {
  if (!process.stdin.isTTY) {
    readFileSync(0, "utf8");
  }
} catch {
  // Ignore stdin read issues on SessionStart.
}

const output = {
  injectSteps: [
    {
      systemMessage: {
        systemMessage:
          "MoBrain Core active. Defaults for ANY public site (even 1-line prompts): DESIGN_VARIANCE=8, HERO_ALIVE=8, MOTION_INTENSITY=7, VISUAL_DENSITY=4 — read `mo-web-design`, `mo-web-signature`, `mo-web-motion`, `mo-web-ia-nav`; ship a Living Hero (`LH1–LH5`, P13 — never a static wallpaper Hero), >=5 non-repeating bands, and >=3 60fps primitives (P12). Admin `/admin` uses compact utilitarian density. Pass `worker.md` to subagents, research unlisted pkgs via `mo-research-pkg`, and run `npx mobrain lint . --strict` before done.",
      },
    },
  ],
};

process.stdout.write(JSON.stringify(output));
