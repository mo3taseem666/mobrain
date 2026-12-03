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
          "MoBrain Core is active. Cite applied MoBrain skills briefly, pass MoBrain Floor constraints (worker.md) to subagents, research unlisted packages via mo-research-pkg before installing, and run `node ~/.gemini/config/plugins/mobrain-websites/scripts/mobrain-lint.mjs . --strict` (or `mobrain lint . --strict`) before completing website work.",
      },
    },
  ],
};

process.stdout.write(JSON.stringify(output));
