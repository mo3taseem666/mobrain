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
          "MoBrain v2.3 Digital Company OS active (8 departments across Engineering, Design, Growth: Core, Architect, Design, Frontend, Security, QA, SEO, Marketing). Team Harness: 1-writer-per-area + 5-field subagent briefs + `mo-eval` binary QA. Public defaults: DESIGN_VARIANCE=8 | HERO_ALIVE=8 | MOTION_INTENSITY=7 | VISUAL_DENSITY=4 (`mo-design-system`, `mo-design-signature`, `mo-design-motion`, `mo-fe-ia-nav`, `mo-seo-tech`, `mo-seo-content`, `mo-mkt-copy` — 0-paint Living Hero P13, >=5 bands, >=3 primitives P12, 0-CLS details.so nav, Lenis R22 reset, AEO/GEO RSC SEO). Admin `/admin` uses `3/0/2/7` (`mo-fe-dashboard`). Pass `worker.md` + pass `npx mobrain lint . --strict` (52 rules) before done.",
      },
    },
  ],
};

process.stdout.write(JSON.stringify(output));
