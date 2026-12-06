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
          "MoBrain v2.0 Studio Team OS active (6 departments: Core, Architect, Design, Frontend, Security, QA). Public defaults (even 1-line prompts): DESIGN_VARIANCE=8 | HERO_ALIVE=8 | MOTION_INTENSITY=7 | VISUAL_DENSITY=4 — pair `mo-design-system`, `mo-design-signature`, `mo-design-motion`, `mo-fe-ia-nav` (0-paint Living Hero LH1–LH5 P13, >=5 non-repeating bands, >=3 60fps primitives P12, 0-CLS details.so nav, Lenis route-top reset R22). Admin `/admin` uses `3/0/2/7` (`mo-fe-dashboard`). Research unlisted pkgs (`mo-research-pkg`), pass `worker.md` to subagents, and pass `npx mobrain lint . --strict` (47 rules) before done.",
      },
    },
  ],
};

process.stdout.write(JSON.stringify(output));
