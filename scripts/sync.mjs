#!/usr/bin/env node
import {
  chmodSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const ALLOWED_PLUGIN_FIELDS = [
  "name",
  "displayName",
  "description",
  "version",
  "author",
  "homepage",
  "repository",
  "logo",
  "suggestedPrompts",
  "disabled",
];

function expandHome(inputPath) {
  if (!inputPath) return inputPath;
  if (inputPath === "~") return os.homedir();
  if (inputPath.startsWith("~/")) return path.join(os.homedir(), inputPath.slice(2));
  return inputPath;
}

function parseArgs(argv) {
  const opts = {
    target: "antigravity",
    modules: null,
    divisions: null,
    dest: null,
    dryRun: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--target" && argv[i + 1]) opts.target = argv[++i];
    else if (arg.startsWith("--target=")) opts.target = arg.split("=")[1];
    else if (arg === "--modules" && argv[i + 1]) opts.modules = argv[++i].split(",").filter(Boolean);
    else if (arg.startsWith("--modules=")) opts.modules = arg.split("=")[1].split(",").filter(Boolean);
    else if ((arg === "--divisions" || arg === "--division") && argv[i + 1]) {
      opts.divisions = argv[++i]
        .split(",")
        .map((d) => d.trim().toLowerCase())
        .filter(Boolean);
    } else if (arg.startsWith("--divisions=") || arg.startsWith("--division=")) {
      opts.divisions = arg
        .split("=")[1]
        .split(",")
        .map((d) => d.trim().toLowerCase())
        .filter(Boolean);
    } else if (arg === "--dest" && argv[i + 1]) opts.dest = expandHome(argv[++i]);
    else if (arg.startsWith("--dest=")) opts.dest = expandHome(arg.split("=")[1]);
  }
  return opts;
}

function loadConfig() {
  return JSON.parse(readFileSync(path.join(REPO_ROOT, "mobrain.config.json"), "utf8"));
}

function resolveSelectedModules(config, requestedModules, requestedDivisions) {
  const selected = [];
  for (const [key, entry] of Object.entries(config.modules || {})) {
    if (requestedModules) {
      if (!requestedModules.includes(key)) continue;
    } else if (requestedDivisions) {
      if (entry.status !== "active") continue;
      const div = String(entry.division || "").toLowerCase();
      if (!entry.alwaysOn && !requestedDivisions.includes(div)) continue;
    } else {
      if (entry.status !== "active") continue;
    }
    const modDir = path.join(REPO_ROOT, entry.path);
    const modJsonPath = path.join(modDir, "module.json");
    if (!existsSync(modJsonPath)) continue;
    const modMeta = JSON.parse(readFileSync(modJsonPath, "utf8"));
    selected.push({ key, entry, modDir, modMeta });
  }
  return selected;
}

function pickPluginManifest(modMeta, fallbackName) {
  const src = modMeta.plugin || {};
  const manifest = {};
  for (const field of ALLOWED_PLUGIN_FIELDS) {
    if (src[field] !== undefined) {
      manifest[field] = src[field];
    }
  }
  if (!manifest.name) manifest.name = fallbackName;
  return manifest;
}

function ensureCleanDir(dirPath, dryRun) {
  if (dryRun) return;
  rmSync(dirPath, { recursive: true, force: true });
  mkdirSync(dirPath, { recursive: true });
}

function copyIfExists(src, dest, dryRun) {
  if (!existsSync(src) || dryRun) return existsSync(src);
  mkdirSync(path.dirname(dest), { recursive: true });
  cpSync(src, dest, { recursive: true });
  return true;
}

function syncAntigravity(modules, destRoot, dryRun, pruneLegacy = false) {
  const root = path.resolve(destRoot || expandHome("~/.gemini/config/plugins"));
  const synced = [];

  if (pruneLegacy && !dryRun) {
    for (const legacyPlugin of ["mobrain-websites"]) {
      rmSync(path.join(root, legacyPlugin), { recursive: true, force: true });
    }
  }

  for (const { entry, modDir, modMeta } of modules) {
    const pluginDir = path.join(root, entry.pluginName);
    ensureCleanDir(pluginDir, dryRun);

    const manifest = pickPluginManifest(modMeta, entry.pluginName);
    if (!dryRun) {
      writeFileSync(path.join(pluginDir, "plugin.json"), JSON.stringify(manifest, null, 2) + "\n");
    }

    // Rules
    copyIfExists(path.join(modDir, "rules", "AGENTS.md"), path.join(pluginDir, "rules", "AGENTS.md"), dryRun);
    // Skills
    copyIfExists(path.join(modDir, "skills"), path.join(pluginDir, "skills"), dryRun);
    // Agents
    copyIfExists(path.join(modDir, "agents"), path.join(pluginDir, "agents"), dryRun);

    // Hooks (MUST place hooks.json at plugin root)
    const hooksJsonSrc = path.join(modDir, "hooks", "hooks.json");
    if (existsSync(hooksJsonSrc)) {
      copyIfExists(hooksJsonSrc, path.join(pluginDir, "hooks.json"), dryRun);
      const hooksScriptsSrc = path.join(modDir, "hooks", "scripts");
      if (existsSync(hooksScriptsSrc)) {
        const hooksDest = path.join(pluginDir, "hooks");
        copyIfExists(hooksScriptsSrc, hooksDest, dryRun);
        copyIfExists(
          path.join(REPO_ROOT, "config", "approved-stack.json"),
          path.join(hooksDest, "approved-stack.json"),
          dryRun
        );
        if (!dryRun) {
          for (const fname of readdirSync(hooksDest)) {
            if (fname.endsWith(".mjs") || fname.endsWith(".sh")) {
              chmodSync(path.join(hooksDest, fname), 0o755);
            }
          }
        }
      }
    }

    // Bundle self-contained mobrain-lint.mjs inside active plugins
    copyIfExists(
      path.join(REPO_ROOT, "scripts", "mobrain-lint.mjs"),
      path.join(pluginDir, "scripts", "mobrain-lint.mjs"),
      dryRun
    );

    synced.push({ plugin: entry.pluginName, path: pluginDir });
  }

  return synced;
}

function upsertManagedAgentsBlock(agentsPath, modules, dryRun) {
  const START = "<!-- MOBRAIN:START -->";
  const END = "<!-- MOBRAIN:END -->";
  const blockSections = [START, ""];
  for (const { entry, modDir } of modules) {
    const ruleFile = path.join(modDir, "rules", "AGENTS.md");
    if (existsSync(ruleFile)) {
      blockSections.push(`<!-- Module: ${entry.pluginName} -->`);
      blockSections.push(readFileSync(ruleFile, "utf8").trim());
      blockSections.push("");
    }
  }
  blockSections.push(END);
  const block = blockSections.join("\n");

  const existing = existsSync(agentsPath) ? readFileSync(agentsPath, "utf8") : "";
  let nextContent;
  const startIdx = existing.indexOf(START);
  const endIdx = existing.indexOf(END);
  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    nextContent =
      existing.slice(0, startIdx) + block + existing.slice(endIdx + END.length);
  } else if (existing.trim()) {
    nextContent = existing.replace(/\s*$/, "") + "\n\n" + block + "\n";
  } else {
    nextContent = block + "\n";
  }

  if (!dryRun) {
    writeFileSync(agentsPath, nextContent);
  }
}

function syncProject(modules, destProject, dryRun) {
  if (!destProject) {
    throw new Error("--dest <project-path> is required when --target project");
  }
  const projectRoot = path.resolve(destProject);
  const skillsDest = path.join(projectRoot, ".agents", "skills");
  if (!dryRun) mkdirSync(skillsDest, { recursive: true });

  const installedSkills = [];
  for (const { modDir } of modules) {
    const srcSkills = path.join(modDir, "skills");
    if (!existsSync(srcSkills)) continue;
    for (const entry of readdirSync(srcSkills, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const destSkill = path.join(skillsDest, entry.name);
      ensureCleanDir(destSkill, dryRun);
      copyIfExists(path.join(srcSkills, entry.name), destSkill, dryRun);
      installedSkills.push(entry.name);
    }
  }

  for (const { modDir } of modules) {
    const srcAgents = path.join(modDir, "agents");
    if (existsSync(srcAgents)) {
      copyIfExists(srcAgents, path.join(projectRoot, ".agents", "agents"), dryRun);
    }
  }

  copyIfExists(
    path.join(REPO_ROOT, "scripts", "mobrain-lint.mjs"),
    path.join(projectRoot, ".agents", "scripts", "mobrain-lint.mjs"),
    dryRun
  );

  upsertManagedAgentsBlock(path.join(projectRoot, "AGENTS.md"), modules, dryRun);
  return { projectRoot, skillsCount: installedSkills.length, skills: installedSkills };
}

function syncClaude(modules, destProject, dryRun) {
  if (!destProject) {
    throw new Error("--dest <project-path> is required when --target claude");
  }
  const projectRoot = path.resolve(destProject);
  const claudeDir = path.join(projectRoot, ".claude");
  const skillsDest = path.join(claudeDir, "skills");
  const agentsDest = path.join(claudeDir, "agents");
  const hooksDest = path.join(claudeDir, "hooks");
  if (!dryRun) {
    mkdirSync(skillsDest, { recursive: true });
    mkdirSync(hooksDest, { recursive: true });
  }

  const installedSkills = [];
  for (const { modDir } of modules) {
    const srcSkills = path.join(modDir, "skills");
    if (existsSync(srcSkills)) {
      for (const entry of readdirSync(srcSkills, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue;
        const destSkill = path.join(skillsDest, entry.name);
        ensureCleanDir(destSkill, dryRun);
        copyIfExists(path.join(srcSkills, entry.name), destSkill, dryRun);
        installedSkills.push(entry.name);
      }
    }
    const srcAgents = path.join(modDir, "agents");
    if (existsSync(srcAgents)) {
      copyIfExists(srcAgents, agentsDest, dryRun);
    }
  }

  const gateSrc = path.join(REPO_ROOT, "core", "hooks", "scripts", "research-install-gate.mjs");
  const gateDest = path.join(hooksDest, "research-install-gate.mjs");
  copyIfExists(gateSrc, gateDest, dryRun);
  copyIfExists(
    path.join(REPO_ROOT, "config", "approved-stack.json"),
    path.join(hooksDest, "approved-stack.json"),
    dryRun
  );
  if (!dryRun && existsSync(gateDest)) {
    chmodSync(gateDest, 0o755);
  }

  copyIfExists(
    path.join(REPO_ROOT, "scripts", "mobrain-lint.mjs"),
    path.join(claudeDir, "scripts", "mobrain-lint.mjs"),
    dryRun
  );

  const claudeMdPath = path.join(projectRoot, "CLAUDE.md");
  upsertManagedAgentsBlock(claudeMdPath, modules, dryRun);

  const settingsPath = path.join(claudeDir, "settings.json");
  const hookCmd = 'node "${CLAUDE_PROJECT_DIR}/.claude/hooks/research-install-gate.mjs"';
  let settings = {};
  if (existsSync(settingsPath)) {
    try {
      settings = JSON.parse(readFileSync(settingsPath, "utf8"));
    } catch {
      settings = {};
    }
  }
  if (!settings.hooks || typeof settings.hooks !== "object") settings.hooks = {};
  if (!Array.isArray(settings.hooks.PreToolUse)) settings.hooks.PreToolUse = [];

  const alreadyRegistered = settings.hooks.PreToolUse.some(
    (entry) =>
      entry?.matcher === "Bash" &&
      Array.isArray(entry?.hooks) &&
      entry.hooks.some((h) => String(h?.command || "").includes("research-install-gate.mjs"))
  );
  if (!alreadyRegistered) {
    settings.hooks.PreToolUse.push({
      matcher: "Bash",
      hooks: [{ type: "command", command: hookCmd }],
    });
  }
  if (!dryRun) {
    mkdirSync(claudeDir, { recursive: true });
    writeFileSync(settingsPath, JSON.stringify(settings, null, 2) + "\n");
  }

  return {
    projectRoot,
    skillsCount: installedSkills.length,
    skills: installedSkills,
    settingsPath,
    claudeMdPath,
  };
}

function syncCursor(modules, destProject, dryRun) {
  if (!destProject) {
    throw new Error("--dest <project-path> is required when --target cursor");
  }
  const base = syncProject(modules, destProject, dryRun);
  const cursorRulesDir = path.join(base.projectRoot, ".cursor", "rules");
  const mdcFiles = [];

  for (const { entry, modDir, modMeta } of modules) {
    const ruleFile = path.join(modDir, "rules", "AGENTS.md");
    if (!existsSync(ruleFile)) continue;
    const desc =
      modMeta?.plugin?.description || `MoBrain ${entry.pluginName} engineering rules`;
    const mdcContent =
      `---\ndescription: ${JSON.stringify(desc)}\nglobs: ""\nalwaysApply: true\n---\n\n` +
      readFileSync(ruleFile, "utf8").trim() +
      "\n";
    const outFile = path.join(cursorRulesDir, `${entry.pluginName}.mdc`);
    if (!dryRun) {
      mkdirSync(cursorRulesDir, { recursive: true });
      writeFileSync(outFile, mdcContent);
    }
    mdcFiles.push(outFile);
  }

  return { ...base, mdcFiles };
}

function syncPortable(modules, destDist, dryRun) {
  const distRoot = path.resolve(destDist || path.join(REPO_ROOT, "dist"));
  const skillsRoot = path.join(distRoot, "skills");
  const claudePluginDir = path.join(distRoot, "claude-plugin");
  const marketplaceDir = path.join(path.dirname(distRoot), ".claude-plugin");

  ensureCleanDir(skillsRoot, dryRun);
  ensureCleanDir(claudePluginDir, dryRun);

  const exportedSkills = [];
  for (const { modDir } of modules) {
    const srcSkills = path.join(modDir, "skills");
    if (!existsSync(srcSkills)) continue;
    for (const entry of readdirSync(srcSkills, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const src = path.join(srcSkills, entry.name);
      copyIfExists(src, path.join(skillsRoot, entry.name), dryRun);
      copyIfExists(src, path.join(claudePluginDir, "skills", entry.name), dryRun);
      exportedSkills.push(entry.name);
    }
    copyIfExists(path.join(modDir, "agents"), path.join(claudePluginDir, "agents"), dryRun);
  }

  // Bundle dual-protocol hook & approved stack inside Claude plugin export
  const claudeHooksDir = path.join(claudePluginDir, "hooks");
  copyIfExists(
    path.join(REPO_ROOT, "core", "hooks", "scripts", "research-install-gate.mjs"),
    path.join(claudeHooksDir, "research-install-gate.mjs"),
    dryRun
  );
  copyIfExists(
    path.join(REPO_ROOT, "config", "approved-stack.json"),
    path.join(claudeHooksDir, "approved-stack.json"),
    dryRun
  );
  if (!dryRun) {
    mkdirSync(claudeHooksDir, { recursive: true });
    chmodSync(path.join(claudeHooksDir, "research-install-gate.mjs"), 0o755);
    writeFileSync(
      path.join(claudeHooksDir, "hooks.json"),
      JSON.stringify(
        {
          hooks: {
            PreToolUse: [
              {
                matcher: "Bash",
                hooks: [
                  {
                    type: "command",
                    command: 'node "${CLAUDE_PLUGIN_ROOT}/hooks/research-install-gate.mjs"',
                  },
                ],
              },
            ],
          },
        },
        null,
        2
      ) + "\n"
    );
  }

  copyIfExists(
    path.join(REPO_ROOT, "scripts", "mobrain-lint.mjs"),
    path.join(distRoot, "scripts", "mobrain-lint.mjs"),
    dryRun
  );

  const pkgVersion = JSON.parse(readFileSync(path.join(REPO_ROOT, "package.json"), "utf8")).version || "1.0.0";
  const claudeManifest = {
    name: "mobrain",
    version: pkgVersion,
    description:
      "MoBrain Multi-Division Digital Company OS (Engineering, Design, SEO, Marketing) & 47 quality gates.",
  };
  if (!dryRun) {
    mkdirSync(path.join(claudePluginDir, ".claude-plugin"), { recursive: true });
    writeFileSync(
      path.join(claudePluginDir, ".claude-plugin", "plugin.json"),
      JSON.stringify(claudeManifest, null, 2) + "\n"
    );
    mkdirSync(marketplaceDir, { recursive: true });
    writeFileSync(
      path.join(marketplaceDir, "marketplace.json"),
      JSON.stringify(
        {
          name: "mobrain-marketplace",
          owner: { name: "MoBrain" },
          plugins: [
            {
              name: "mobrain",
              source: "./dist/claude-plugin",
              description: claudeManifest.description,
              version: pkgVersion,
            },
          ],
        },
        null,
        2
      ) + "\n"
    );
  }

  return { distRoot, marketplaceDir, skillsCount: exportedSkills.length, skills: exportedSkills };
}

export function runSync(rawArgs = []) {
  const opts = parseArgs(rawArgs);
  const config = loadConfig();
  const modules = resolveSelectedModules(config, opts.modules, opts.divisions);

  if (opts.target === "antigravity") {
    return {
      target: "antigravity",
      dryRun: opts.dryRun,
      result: syncAntigravity(modules, opts.dest, opts.dryRun, !opts.modules && !opts.divisions),
    };
  }
  if (opts.target === "project" || opts.target === "codex") {
    return { target: opts.target, dryRun: opts.dryRun, result: syncProject(modules, opts.dest, opts.dryRun) };
  }
  if (opts.target === "claude") {
    return { target: "claude", dryRun: opts.dryRun, result: syncClaude(modules, opts.dest, opts.dryRun) };
  }
  if (opts.target === "cursor") {
    return { target: "cursor", dryRun: opts.dryRun, result: syncCursor(modules, opts.dest, opts.dryRun) };
  }
  if (opts.target === "portable") {
    return { target: "portable", dryRun: opts.dryRun, result: syncPortable(modules, opts.dest, opts.dryRun) };
  }
  throw new Error(`Unsupported target: ${opts.target}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const outcome = runSync(process.argv.slice(2));
  process.stdout.write(JSON.stringify(outcome, null, 2) + "\n");
}
