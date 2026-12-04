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
          "MoBrain Core is active. For ANY website request (even a short prompt like 'build me a website'), automatically enter MoBrain Studio Masterpiece Mode: read `mo-web-design`, `mo-web-signature`, `mo-web-motion`, and `mo-web-ia-nav`; ship >= 5 non-repeating section archetypes and >= 3 performance-hardened 60fps signature interactive primitives (never repetitive static card grids). Cite applied MoBrain skills briefly, pass `worker.md` constraints to subagents, research unlisted packages via `mo-research-pkg`, and run `npx mobrain lint . --strict` before finishing.",
      },
    },
  ],
};

process.stdout.write(JSON.stringify(output));
