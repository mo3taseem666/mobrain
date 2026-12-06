#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";

const VALUE_FLAGS = new Set([
  "-F",
  "--filter",
  "--cwd",
  "--prefix",
  "--registry",
  "--tag",
  "--workspace",
  "-w",
  "--store-dir",
  "--config",
]);

function readStdin() {
  try {
    return readFileSync(0, "utf8");
  } catch {
    return "";
  }
}

function loadApprovedStack() {
  const candidates = [
    new URL("./approved-stack.json", import.meta.url),
    new URL("../../../config/approved-stack.json", import.meta.url),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return JSON.parse(readFileSync(candidate, "utf8"));
    }
  }
  return null;
}

function splitShellSegments(commandLine) {
  const segments = [];
  let current = "";
  let quote = null;
  let escaped = false;

  for (let i = 0; i < commandLine.length; i++) {
    const ch = commandLine[i];
    if (escaped) {
      current += ch;
      escaped = false;
      continue;
    }
    if (ch === "\\" && quote !== "'") {
      current += ch;
      escaped = true;
      continue;
    }
    if (ch === "'" || ch === '"') {
      if (quote === ch) {
        quote = null;
      } else if (!quote) {
        quote = ch;
      }
      current += ch;
      continue;
    }
    if (!quote) {
      const two = commandLine.slice(i, i + 2);
      if (two === "&&" || two === "||") {
        segments.push(current.trim());
        current = "";
        i++;
        continue;
      }
      if (ch === ";" || ch === "|" || ch === "\n") {
        segments.push(current.trim());
        current = "";
        continue;
      }
    }
    current += ch;
  }
  if (current.trim()) {
    segments.push(current.trim());
  }
  return segments;
}

function tokenizeSegment(segment) {
  const tokens = [];
  let current = "";
  let quote = null;
  let escaped = false;

  for (let i = 0; i < segment.length; i++) {
    const ch = segment[i];
    if (escaped) {
      current += ch;
      escaped = false;
      continue;
    }
    if (ch === "\\" && quote !== "'") {
      escaped = true;
      continue;
    }
    if (ch === "'" || ch === '"') {
      if (quote === ch) {
        quote = null;
      } else if (!quote) {
        quote = ch;
      } else {
        current += ch;
      }
      continue;
    }
    if (!quote && /\s/.test(ch)) {
      if (current) {
        tokens.push(current);
        current = "";
      }
      continue;
    }
    current += ch;
  }
  if (current) {
    tokens.push(current);
  }
  return tokens;
}

function stripPackageVersion(spec) {
  if (spec.startsWith("file:") || spec.startsWith("workspace:") || spec.startsWith("./") || spec.startsWith("../")) {
    return null;
  }
  if (spec.startsWith("@")) {
    const secondAt = spec.indexOf("@", 1);
    return secondAt === -1 ? spec : spec.slice(0, secondAt);
  }
  const at = spec.indexOf("@");
  return at === -1 ? spec : spec.slice(0, at);
}

function extractInstalledPackages(commandLine) {
  const packages = [];
  const segments = splitShellSegments(commandLine);

  for (const segment of segments) {
    const tokens = tokenizeSegment(segment);
    let idx = 0;

    while (
      idx < tokens.length &&
      (tokens[idx] === "env" ||
        tokens[idx] === "command" ||
        tokens[idx] === "sudo" ||
        tokens[idx] === "corepack" ||
        /^[A-Za-z_][A-Za-z0-9_]*=/.test(tokens[idx]))
    ) {
      idx++;
    }
    if (tokens[idx] === "npx" && ["npm", "pnpm", "yarn", "bun"].includes(tokens[idx + 1])) {
      idx++;
    }
    if (idx >= tokens.length) continue;

    const pm = tokens[idx];
    if (!["npm", "pnpm", "yarn", "bun"].includes(pm)) continue;
    idx++;

    // Collect flags before subcommand (e.g., pnpm --filter web add zod)
    const positional = [];
    while (idx < tokens.length) {
      const tok = tokens[idx];
      if (tok === "--") {
        idx++;
        break;
      }
      if (tok.startsWith("-")) {
        if (VALUE_FLAGS.has(tok) && !tok.includes("=")) {
          idx += 2;
        } else {
          idx++;
        }
        continue;
      }
      positional.push(tok);
      idx++;
    }

    if (positional.length === 0) continue;
    const subcmd = positional[0];
    const isInstallCmd =
      (pm === "npm" && ["i", "install", "add"].includes(subcmd)) ||
      (pm === "pnpm" && ["add"].includes(subcmd)) ||
      (pm === "yarn" && ["add"].includes(subcmd)) ||
      (pm === "bun" && ["add", "install", "i"].includes(subcmd));

    if (!isInstallCmd) continue;

    // Bare `npm install` / `bun install` without package arguments is allowed.
    for (const rawPkg of positional.slice(1)) {
      const name = stripPackageVersion(rawPkg);
      if (name) packages.push(name);
    }
  }

  return [...new Set(packages)];
}

function isApprovedPackage(pkg, approvedGroups) {
  const list = Object.values(approvedGroups || {}).flat();
  return list.some((pattern) => {
    if (pattern.endsWith("/*")) {
      const prefix = pattern.slice(0, -1);
      return pkg.startsWith(prefix);
    }
    return pkg === pattern;
  });
}

function allow(isClaude = false) {
  process.stdout.write(JSON.stringify(isClaude ? {} : { decision: "allow" }));
}

function deny(reason, isClaude = false) {
  if (isClaude) {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason: reason,
        },
      })
    );
    return;
  }
  process.stdout.write(JSON.stringify({ decision: "deny", reason }));
}

function main() {
  const raw = readStdin().trim();
  if (!raw) return allow(false);

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return allow(false);
  }

  const isClaude =
    typeof payload?.tool_input?.command === "string" ||
    typeof payload?.hook_event_name === "string";

  const commandLine =
    payload?.toolCall?.args?.CommandLine ?? payload?.tool_input?.command ?? "";
  if (!commandLine || /(?:^|\s)MOBRAIN_RESEARCHED=1(?:\s|$)/.test(commandLine)) {
    return allow(isClaude);
  }

  const packages = extractInstalledPackages(commandLine);
  if (packages.length === 0) {
    return allow(isClaude);
  }

  const stack = loadApprovedStack();
  if (!stack) {
    return allow(isClaude);
  }

  const discouragedHits = [];
  const unlisted = [];

  for (const pkg of packages) {
    if (stack.discouraged && stack.discouraged[pkg]) {
      const info = stack.discouraged[pkg];
      discouragedHits.push(`'${pkg}' (${info.reason} -> use ${info.alternative})`);
      continue;
    }
    if (!isApprovedPackage(pkg, stack.approved)) {
      unlisted.push(pkg);
    }
  }

  if (discouragedHits.length > 0) {
    return deny(
      `MoBrain Research-Before-Install Gate: Discouraged package(s) blocked: ${discouragedHits.join("; ")}. Prefer the MoBrain alternative, or justify after research with MOBRAIN_RESEARCHED=1.`,
      isClaude
    );
  }

  if (unlisted.length > 0) {
    return deny(
      `MoBrain Research-Before-Install Gate: Unlisted package(s) [${unlisted.join(", ")}] are not in approved-stack.json. First run the mo-research-pkg skill (verify latest release, bundle size, Next.js/React 19 compatibility, and compare 2-3 modern alternatives), present the comparison, then re-run prefixed with MOBRAIN_RESEARCHED=1 (or add to config/approved-stack.json).`,
      isClaude
    );
  }

  return allow(isClaude);
}

main();
