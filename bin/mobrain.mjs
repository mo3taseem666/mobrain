#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runLint } from "../scripts/mobrain-lint.mjs";
import { runSync } from "../scripts/sync.mjs";
import { validateRepo } from "../scripts/validate.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

function readPackageJson() {
  return JSON.parse(readFileSync(path.join(REPO_ROOT, "package.json"), "utf8"));
}

function readConfig() {
  return JSON.parse(readFileSync(path.join(REPO_ROOT, "mobrain.config.json"), "utf8"));
}

function printHelp() {
  const pkg = readPackageJson();
  console.log(`MoBrain CLI v${pkg.version} — Personal modular AI engineering & taste brain

Usage:
  mobrain <command> [options]

Commands:
  install   Universal setup into the current project (default), or target a specific agent
              Options: --claude  --cursor  --codex  --antigravity  --project
                       --dest <path>  --modules core,seo,marketing
                       --divisions core,engineering,design,growth  --dry-run  --json
  sync      Sync modules into any target harness
              Options: --target project|claude|cursor|codex|antigravity|portable
                       --modules core,seo,marketing  --divisions engineering,growth
                       --dest <path>  --dry-run
  lint      Run the zero-dependency anti-slop, RTL, Dashboard UX & SEO scanner
              Usage: mobrain lint <target-dir> [--strict] [--json] [--mode site|dashboard|all]
  validate  Validate SKILL.md frontmatter, AGENTS.md budgets, links, and manifests
  doctor    Inspect environment, active modules, installed plugins, and repo health
              Options: --json

Options:
  -h, --help      Show this help message
  -v, --version   Show CLI version
`);
}

function parseLintArgs(args) {
  const opts = { target: ".", strict: false, json: false, mode: "all" };
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--strict") opts.strict = true;
    else if (arg === "--json") opts.json = true;
    else if (arg === "--mode" && args[i + 1]) opts.mode = args[++i];
    else if (arg.startsWith("--mode=")) opts.mode = arg.split("=")[1];
    else if (!arg.startsWith("-")) opts.target = arg;
  }
  return opts;
}

function formatLintText(result) {
  const lines = [
    `MoBrain Lint Report — ${result.target}`,
    `Files scanned: ${result.filesScanned} | Floor: ${result.counts.floor} | Reflex: ${result.counts.reflex} | Finish: ${result.counts.finish}`,
    "",
  ];
  if (result.findings.length === 0) {
    lines.push("PASS — Zero MoBrain findings.");
    return lines.join("\n");
  }
  for (const f of result.findings) {
    lines.push(`[${f.tier.toUpperCase()}] ${f.id} — ${f.file}:${f.line} — ${f.message}`);
  }
  return lines.join("\n");
}

function runDoctor(args) {
  const asJson = args.includes("--json");
  const pkg = readPackageJson();
  const config = readConfig();
  const validation = validateRepo();

  const pluginsRoot = path.join(os.homedir(), ".gemini", "config", "plugins");
  const activeModules = [];
  const plannedModules = [];
  const divisions = {};
  const installedPlugins = {};

  for (const [name, mod] of Object.entries(config.modules || {})) {
    const div = mod.division || "other";
    if (!divisions[div]) divisions[div] = { active: [], planned: [] };
    if (mod.status === "active") {
      activeModules.push(name);
      divisions[div].active.push(name);
      const pluginDir = path.join(pluginsRoot, mod.pluginName);
      installedPlugins[mod.pluginName] = {
        installed: existsSync(path.join(pluginDir, "plugin.json")),
        path: pluginDir,
      };
    } else {
      plannedModules.push(name);
      divisions[div].planned.push(name);
    }
  }

  const report = {
    name: pkg.name,
    version: pkg.version,
    nodeVersion: process.version,
    repoRoot: REPO_ROOT,
    divisions,
    activeModules,
    plannedModules,
    antigravityPlugins: installedPlugins,
    validation,
  };

  if (asJson) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`MoBrain Doctor (v${pkg.version}, Node ${process.version})`);
    console.log(`Divisions:       ${Object.keys(divisions).join(", ")}`);
    console.log(`Active modules:  ${activeModules.join(", ")}`);
    console.log(`Planned modules: ${plannedModules.join(", ")}`);
    console.log("Antigravity plugins:");
    for (const [plugin, info] of Object.entries(installedPlugins)) {
      console.log(`  - ${plugin}: ${info.installed ? "INSTALLED" : "NOT INSTALLED"} (${info.path})`);
    }
    console.log(
      `Repo validation: ${validation.valid ? "PASS" : "FAIL"} (${validation.stats.skillsChecked} skills, ${validation.stats.agentsChecked} agents, ${validation.stats.linksChecked} links)`
    );
    if (!validation.valid) {
      for (const err of validation.errors) console.error(`  ! ${err}`);
    }
  }

  return validation.valid ? 0 : 1;
}

function runInstall(subArgs) {
  let target = "project";
  let explicitTarget = false;
  let dest = null;
  let modules = null;
  let divisions = null;
  let dryRun = false;
  let asJson = false;

  for (let i = 0; i < subArgs.length; i++) {
    const arg = subArgs[i];
    if (arg === "--project") {
      target = "project";
      explicitTarget = true;
    } else if (arg === "--claude") {
      target = "claude";
      explicitTarget = true;
    } else if (arg === "--cursor") {
      target = "cursor";
      explicitTarget = true;
    } else if (arg === "--codex") {
      target = "codex";
      explicitTarget = true;
    } else if (arg === "--antigravity") {
      target = "antigravity";
      explicitTarget = true;
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--json") {
      asJson = true;
    } else if (arg === "--target" && subArgs[i + 1]) {
      target = subArgs[++i];
      explicitTarget = true;
    } else if (arg.startsWith("--target=")) {
      target = arg.split("=")[1];
      explicitTarget = true;
    } else if (arg === "--dest" && subArgs[i + 1]) {
      dest = subArgs[++i];
    } else if (arg.startsWith("--dest=")) {
      dest = arg.split("=")[1];
    } else if (arg === "--modules" && subArgs[i + 1]) {
      modules = subArgs[++i];
    } else if (arg.startsWith("--modules=")) {
      modules = arg.split("=")[1];
    } else if ((arg === "--divisions" || arg === "--division") && subArgs[i + 1]) {
      divisions = subArgs[++i];
    } else if (arg.startsWith("--divisions=") || arg.startsWith("--division=")) {
      divisions = arg.split("=")[1];
    }
  }

  if (["project", "codex", "claude", "cursor"].includes(target) && !dest) {
    dest = process.cwd();
  }

  const syncArgs = ["--target", target];
  if (dest) syncArgs.push("--dest", dest);
  if (modules) syncArgs.push("--modules", modules);
  if (divisions) syncArgs.push("--divisions", divisions);
  if (dryRun) syncArgs.push("--dry-run");

  const outcome = runSync(syncArgs);
  if (asJson) {
    console.log(JSON.stringify(outcome, null, 2));
    return;
  }

  const pkg = readPackageJson();
  const suffix = dryRun ? " (dry-run)" : "";
  if (outcome.target === "antigravity") {
    console.log(`MoBrain v${pkg.version} installed for Antigravity${suffix}:`);
    for (const item of outcome.result) {
      console.log(`  - ${item.plugin} -> ${item.path}`);
    }
    console.log("\nRun 'mobrain doctor' to verify or 'mobrain lint . --strict' in any Next.js project.");
  } else if (outcome.target === "claude") {
    console.log(`MoBrain v${pkg.version} installed for Claude Code${suffix}: ${outcome.result.projectRoot}`);
    console.log(`  - ${outcome.result.skillsCount} skills -> .claude/skills/`);
    console.log("  - specialist agents -> .claude/agents/");
    console.log("  - install gate hook -> .claude/hooks/research-install-gate.mjs + .claude/settings.json");
    console.log("  - rules merged -> CLAUDE.md");
  } else if (outcome.target === "cursor") {
    console.log(`MoBrain v${pkg.version} installed for Cursor${suffix}: ${outcome.result.projectRoot}`);
    console.log(`  - ${outcome.result.mdcFiles.length} .mdc rules -> .cursor/rules/`);
    console.log(`  - ${outcome.result.skillsCount} skills -> .agents/skills/`);
    console.log("  - rules merged -> AGENTS.md");
  } else if (outcome.target === "project" || outcome.target === "codex") {
    const label = outcome.target === "codex" ? "for Codex / Universal Agents" : "into project";
    console.log(`MoBrain v${pkg.version} installed ${label}${suffix}: ${outcome.result.projectRoot}`);
    console.log(`  - ${outcome.result.skillsCount} skills -> .agents/skills/`);
    console.log("  - linter -> .agents/scripts/mobrain-lint.mjs");
    console.log("  - rules merged -> AGENTS.md");
    if (!explicitTarget) {
      console.log("\nTip: For agent-specific extras, pass --claude, --cursor, --codex, or --antigravity.");
    }
  } else if (outcome.target === "portable") {
    console.log(`MoBrain v${pkg.version} exported portable bundle${suffix}: ${outcome.result.distRoot}`);
    console.log(`  - ${outcome.result.skillsCount} skills exported`);
  }
}

function main() {
  const args = process.argv.slice(2);
  const cmd = args[0];

  if (!cmd || cmd === "-h" || cmd === "--help" || cmd === "help") {
    printHelp();
    process.exit(0);
  }
  if (cmd === "-v" || cmd === "--version" || cmd === "version") {
    console.log(readPackageJson().version);
    process.exit(0);
  }

  const subArgs = args.slice(1);
  if (cmd === "install") {
    runInstall(subArgs);
    process.exit(0);
  }
  if (cmd === "sync") {
    const outcome = runSync(subArgs);
    console.log(JSON.stringify(outcome, null, 2));
    process.exit(0);
  }
  if (cmd === "lint") {
    const opts = parseLintArgs(subArgs);
    const result = runLint(opts.target, opts);
    if (opts.json) console.log(JSON.stringify(result, null, 2));
    else console.log(formatLintText(result));
    process.exit(result.exitCode);
  }
  if (cmd === "validate") {
    const result = validateRepo();
    if (result.valid) {
      console.log(
        `MoBrain Validation PASSED (${result.stats.modulesChecked} modules, ${result.stats.skillsChecked} skills, ${result.stats.agentsChecked} agents, ${result.stats.rulesChecked} rules, ${result.stats.linksChecked} relative links verified).`
      );
      process.exit(0);
    } else {
      console.error("MoBrain Validation FAILED:");
      for (const err of result.errors) console.error(`  - ${err}`);
      process.exit(1);
    }
  }
  if (cmd === "doctor") {
    process.exit(runDoctor(subArgs));
  }

  console.error(`Unknown command: ${cmd}\n`);
  printHelp();
  process.exit(1);
}

main();
