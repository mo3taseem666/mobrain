#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const ALLOWED_PLUGIN_FIELDS = new Set([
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
]);

const VALID_DIVISIONS = new Set(["core", "engineering", "design", "growth", "business"]);

function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return null;
  const raw = match[1];
  const fields = {};
  for (const line of raw.split("\n")) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) {
      fields[kv[1]] = kv[2].replace(/^['"]|['"]$/g, "").trim();
    }
  }
  return fields;
}

function validateJsonFile(relPath, errors) {
  const full = path.join(REPO_ROOT, relPath);
  if (!existsSync(full)) {
    errors.push(`Missing required JSON file: ${relPath}`);
    return null;
  }
  try {
    return JSON.parse(readFileSync(full, "utf8"));
  } catch (err) {
    errors.push(`Invalid JSON in ${relPath}: ${err.message}`);
    return null;
  }
}

export function validateRepo() {
  const errors = [];
  const stats = {
    modulesChecked: 0,
    skillsChecked: 0,
    agentsChecked: 0,
    linksChecked: 0,
    rulesChecked: 0,
    totalAgentsBytes: 0,
  };

  const config = validateJsonFile("mobrain.config.json", errors);
  validateJsonFile("config/approved-stack.json", errors);
  if (!config || !config.modules) {
    return { valid: false, errors, stats };
  }

  const maxSkillLines = config.lint?.maxSkillLines ?? 300;
  const maxAgentsBytes = config.lint?.maxAgentsBytes ?? 6144;
  const maxModuleAgentsBytes = config.lint?.maxModuleAgentsBytes ?? 1800;

  for (const [modKey, modEntry] of Object.entries(config.modules)) {
    stats.modulesChecked++;
    if (!modEntry.division || !VALID_DIVISIONS.has(modEntry.division)) {
      errors.push(
        `Module '${modKey}' in mobrain.config.json must declare a valid division (${[...VALID_DIVISIONS].join(", ")}).`
      );
    }
    const modDir = path.join(REPO_ROOT, modEntry.path);
    const modJsonRel = path.join(modEntry.path, "module.json");
    const modJson = validateJsonFile(modJsonRel, errors);
    if (!modJson) continue;

    if (modJson.plugin) {
      for (const key of Object.keys(modJson.plugin)) {
        if (!ALLOWED_PLUGIN_FIELDS.has(key)) {
          errors.push(`Disallowed Antigravity plugin field '${key}' in ${modJsonRel}`);
        }
      }
      if (Array.isArray(modJson.plugin.suggestedPrompts) && modJson.plugin.suggestedPrompts.length > 3) {
        errors.push(`${modJsonRel}: suggestedPrompts exceeds maximum of 3.`);
      }
    }

    if (modEntry.status !== "active") continue;

    // Validate rules/AGENTS.md
    const agentsPath = path.join(modDir, "rules", "AGENTS.md");
    if (!existsSync(agentsPath)) {
      errors.push(`Active module '${modKey}' missing rules/AGENTS.md`);
    } else {
      stats.rulesChecked++;
      const agentsContent = readFileSync(agentsPath, "utf8");
      if (agentsContent.startsWith("---")) {
        errors.push(`${modEntry.path}/rules/AGENTS.md must NOT contain YAML frontmatter.`);
      }
      const bytes = Buffer.byteLength(agentsContent, "utf8");
      stats.totalAgentsBytes += bytes;
      if (bytes > maxModuleAgentsBytes) {
        errors.push(`${modEntry.path}/rules/AGENTS.md is ${bytes} bytes (max ${maxModuleAgentsBytes}).`);
      }
    }

    // Validate hooks.json if present
    const hooksJsonPath = path.join(modDir, "hooks", "hooks.json");
    if (existsSync(hooksJsonPath)) {
      validateJsonFile(path.join(modEntry.path, "hooks", "hooks.json"), errors);
    }

    // Validate skills/*/SKILL.md
    const skillsDir = path.join(modDir, "skills");
    if (!existsSync(skillsDir)) {
      errors.push(`Active module '${modKey}' missing skills/ directory.`);
      continue;
    }
    for (const dirent of readdirSync(skillsDir, { withFileTypes: true })) {
      if (!dirent.isDirectory()) continue;
      stats.skillsChecked++;
      const skillDir = path.join(skillsDir, dirent.name);
      const skillMd = path.join(skillDir, "SKILL.md");
      const relSkill = path.join(modEntry.path, "skills", dirent.name, "SKILL.md");
      if (!existsSync(skillMd)) {
        errors.push(`Missing SKILL.md in ${path.join(modEntry.path, "skills", dirent.name)}`);
        continue;
      }

      const content = readFileSync(skillMd, "utf8");
      const lineCount = content.split("\n").length;
      if (lineCount > maxSkillLines) {
        errors.push(`${relSkill} is ${lineCount} lines (max ${maxSkillLines}). Move details to references/.`);
      }

      const fm = parseFrontmatter(content);
      if (!fm) {
        errors.push(`${relSkill} missing valid YAML frontmatter.`);
      } else {
        if (fm.name !== dirent.name) {
          errors.push(`${relSkill} frontmatter name '${fm.name}' does not match folder '${dirent.name}'.`);
        }
        if (!fm.description || fm.description.length < 15) {
          errors.push(`${relSkill} frontmatter description is missing or too short.`);
        } else if (fm.description.length > 420) {
          errors.push(
            `${relSkill} frontmatter description is ${fm.description.length} chars (max 420 for crisp skill discovery).`
          );
        }
      }

      // Check relative markdown links
      const linkRe = /\[[^\]]+\]\((\.\/[^)#\s]+)(?:#[^)\s]*)?\)/g;
      let match;
      while ((match = linkRe.exec(content)) !== null) {
        stats.linksChecked++;
        const resolved = path.resolve(skillDir, match[1]);
        if (!existsSync(resolved) || statSync(resolved).isDirectory() === undefined) {
          errors.push(`${relSkill} has broken relative link '${match[1]}'`);
        }
      }
    }

    // Validate specialist subagent specs under agents/*.md if present
    const agentsDir = path.join(modDir, "agents");
    if (existsSync(agentsDir)) {
      for (const dirent of readdirSync(agentsDir, { withFileTypes: true })) {
        if (!dirent.isFile() || !dirent.name.endsWith(".md")) continue;
        stats.agentsChecked++;
        const expectedAgentName = dirent.name.replace(/\.md$/, "");
        const relAgent = path.join(modEntry.path, "agents", dirent.name);
        const rawAgent = readFileSync(path.join(agentsDir, dirent.name), "utf8");
        const afm = parseFrontmatter(rawAgent);
        if (!afm) {
          errors.push(`${relAgent} missing valid YAML frontmatter.`);
        } else {
          if (afm.name !== expectedAgentName) {
            errors.push(`${relAgent} frontmatter name '${afm.name}' does not match '${expectedAgentName}'.`);
          }
          if (!afm.description || afm.description.length < 15 || afm.description.length > 420) {
            errors.push(`${relAgent} frontmatter description must be 15..420 chars.`);
          }
        }
      }
    }
  }

  if (stats.totalAgentsBytes > maxAgentsBytes) {
    errors.push(
      `Combined active rules/AGENTS.md (${stats.totalAgentsBytes} bytes) exceeds maxAgentsBytes (${maxAgentsBytes}).`
    );
  }

  // Validate relative markdown links in README.md and docs/*.md
  const docFiles = [path.join(REPO_ROOT, "README.md")];
  const docsDir = path.join(REPO_ROOT, "docs");
  if (existsSync(docsDir)) {
    for (const f of readdirSync(docsDir)) {
      if (f.endsWith(".md")) docFiles.push(path.join(docsDir, f));
    }
  }
  for (const docPath of docFiles) {
    if (!existsSync(docPath)) continue;
    const rawDoc = readFileSync(docPath, "utf8").replace(/```[\s\S]*?```/g, "");
    const relDoc = path.relative(REPO_ROOT, docPath);
    const linkRe = /\[[^\]]+\]\((\.[^)#\s]+)(?:#[^)\s]*)?\)/g;
    let match;
    while ((match = linkRe.exec(rawDoc)) !== null) {
      stats.linksChecked++;
      const resolved = path.resolve(path.dirname(docPath), match[1]);
      if (!existsSync(resolved)) {
        errors.push(`${relDoc} has broken relative link '${match[1]}'`);
      }
    }
  }

  return { valid: errors.length === 0, errors, stats };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const result = validateRepo();
  if (result.valid) {
    const estTokens = Math.round(result.stats.totalAgentsBytes / 4);
    console.log(
      `MoBrain Validation PASSED (${result.stats.modulesChecked} modules, ${result.stats.skillsChecked} skills, ${result.stats.agentsChecked} agents, ${result.stats.rulesChecked} rules, ${result.stats.linksChecked} relative links verified, AGENTS.md: ${result.stats.totalAgentsBytes} bytes / ~${estTokens} tokens).`
    );
    process.exit(0);
  } else {
    console.error("MoBrain Validation FAILED:");
    for (const err of result.errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }
}
