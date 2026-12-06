import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

function runNode(relScript, args = [], stdinJson = null) {
  const scriptPath = path.isAbsolute(relScript) ? relScript : path.join(REPO_ROOT, relScript);
  return spawnSync(process.execPath, [scriptPath, ...args], {
    cwd: REPO_ROOT,
    input: stdinJson === null ? undefined : typeof stdinJson === "string" ? stdinJson : JSON.stringify(stdinJson),
    encoding: "utf8",
  });
}

test("1. validate.mjs passes on entire MoBrain repository", () => {
  const res = runNode("scripts/validate.mjs");
  assert.equal(res.status, 0, `validate failed:\n${res.stdout}\n${res.stderr}`);
  assert.match(res.stdout, /MoBrain Validation PASSED/);
});

test("2. mobrain-lint catches all expected Floor, Reflex, and Finish rules on bad-ai-slop-site", () => {
  const fixture = path.join(REPO_ROOT, "tests/fixtures/bad-ai-slop-site");
  const res = runNode("scripts/mobrain-lint.mjs", [fixture, "--json"]);
  assert.equal(res.status, 2, `Expected exit 2 for Floor violations, got ${res.status}`);

  const report = JSON.parse(res.stdout);
  const foundIds = new Set(report.findings.map((f) => f.id));

  for (const expectedId of [
    "F01-NO-UI-EMOJI",
    "F02-NO-BROWSER-DIALOG",
    "F03-NO-CLICHE-SPARKLES",
    "F04-ICON-LIBRARY-DRIFT",
    "F05-SEO-MISSING-ESSENTIALS",
    "F06-SINGLE-H1",
    "F07-NO-HARDCODED-SECRETS",
    "F08-NO-PUBLIC-ENV-SECRETS",
    "F09-NO-UNSAFE-EVAL",
    "F10-UNSAFE-DANGEROUS-HTML",
    "F11-RAW-SQL-INTERPOLATION",
    "F12-SERVER-ACTION-NO-AUTH-OR-ZOD",
    "R01-EYEBROW-PILL",
    "R02-PURPLE-BLUE-GRADIENT",
    "R03-GRADIENT-TEXT-HEADING",
    "R04-SECOND-ORDER-SLOP",
    "R05-GENERIC-AI-COPY",
    "R06-RTL-PHYSICAL-CLASSES",
    "R07-DASHBOARD-INLINE-FORM",
    "R08-DASHBOARD-RAW-TABLE",
    "R09-UNTOUCHED-INTER-FONT",
    "R10-LENIS-SMOOTH-SCROLL-CONFLICT",
    "R11-LAYOUT-THRASH-ANIMATION",
    "R12-ANIMATE-BLUR-FILTER",
    "R13-TRANSITION-ALL-SLOP",
    "R14-RAF-OR-LENIS-NO-CLEANUP",
    "R22-LENIS-MISSING-ROUTE-SCROLL-RESET",
    "R15-STATE-IN-HIGH-FREQ-LISTENER",
    "R16-CLIENT-PAGE-BLOAT",
    "R17-RTL-DIRECTIONAL-ICON",
    "R18-STALE-HTML-DIR-SYNC",
    "R19-ARABIC-TIGHT-TYPOGRAPHY",
    "P01-RAW-IMG-TAG",
    "P02-MISSING-ALT",
    "P03-MISSING-REDUCED-MOTION",
    "P04-ANIMATION-MISSING-REDUCED-MOTION",
    "P05-FULL-MOTION-IMPORT",
    "P06-NO-BESPOKE-VISUAL-ASSETS",
    "P07-MOTION-INSTALLED-BUT-STATIC",
    "P08-HERO-NOT-FULL-VIEWPORT",
    "P09-MISSING-DISPLAY-BODY-FONT-PAIRING",
    "P10-HOVER-TRANSITION-HYGIENE",
  ]) {
    assert.ok(foundIds.has(expectedId), `Missing expected finding ${expectedId}. Found: ${[...foundIds].join(", ")}`);
  }
});

test("3. mobrain-lint --strict passes cleanly with zero findings on clean-mobrain-site", () => {
  const fixture = path.join(REPO_ROOT, "tests/fixtures/clean-mobrain-site");
  const res = runNode("scripts/mobrain-lint.mjs", [fixture, "--strict", "--json"]);
  assert.equal(res.status, 0, `Expected exit 0, got ${res.status}:\n${res.stdout}`);

  const report = JSON.parse(res.stdout);
  assert.equal(report.counts.floor, 0);
  assert.equal(report.counts.reflex, 0);
  assert.equal(report.counts.finish, 0);
});

test("4. mobrain-ignore suppresses Reflex rules but CANNOT suppress Floor rules", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-ignore-test-"));
  try {
    const file = path.join(tmpDir, "Sample.tsx");
    writeFileSync(
      file,
      `export function Sample() {
  // mobrain-ignore: R01 intentionally styled pill for legacy badge
  const pill = <span className="uppercase tracking-widest rounded-full">Tag</span>;
  // mobrain-ignore: F01 try to suppress emoji
  return <div>{pill}<button>🚀 Go</button></div>;
}
`
    );

    const res = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(res.status, 2);
    const report = JSON.parse(res.stdout);
    const ids = report.findings.map((f) => f.id);
    assert.ok(!ids.includes("R01-EYEBROW-PILL"), "R01 should be suppressed by mobrain-ignore");
    assert.ok(ids.includes("F01-NO-UI-EMOJI"), "F01 Floor rule must NOT be suppressed by mobrain-ignore");
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("5. research-install-gate.mjs enforces approved, discouraged, unlisted, and researched commands", () => {
  const hook = "core/hooks/scripts/research-install-gate.mjs";
  const cases = [
    { cmd: "pnpm add @phosphor-icons/react zod nuqs", expected: "allow" },
    { cmd: "pnpm add lenis gsap @gsap/react motion", expected: "allow" },
    { cmd: "pnpm add server-only isomorphic-dompurify", expected: "allow" },
    { cmd: "pnpm add next-themes date-fns jose", expected: "allow" },
    { cmd: "pnpm install --frozen-lockfile", expected: "allow" },
    { cmd: "ls -la", expected: "allow" },
    { cmd: "pnpm add some-random-unlisted-pkg", expected: "deny", mustMatch: /mo-research-pkg.*MOBRAIN_RESEARCHED=1/ },
    { cmd: "npm install moment", expected: "deny", mustMatch: /Discouraged.*Intl\.DateTimeFormat|date-fns/ },
    { cmd: "pnpm add @studio-freight/lenis", expected: "deny", mustMatch: /Discouraged.*lenis/ },
    { cmd: "pnpm add aos", expected: "deny", mustMatch: /Discouraged.*ScrollTrigger/ },
    { cmd: "pnpm add crypto-js", expected: "deny", mustMatch: /Discouraged.*node:crypto/ },
    { cmd: "pnpm add jsonwebtoken", expected: "deny", mustMatch: /Discouraged.*jose/ },
    { cmd: "MOBRAIN_RESEARCHED=1 pnpm add some-random-unlisted-pkg", expected: "allow" },
  ];

  for (const tc of cases) {
    // Antigravity PreToolUse payload
    const agyRes = runNode(hook, [], { toolCall: { name: "run_command", args: { CommandLine: tc.cmd } } });
    assert.equal(agyRes.status, 0, `Antigravity hook crashed for '${tc.cmd}': ${agyRes.stderr}`);
    const agyOut = JSON.parse(agyRes.stdout);
    assert.equal(agyOut.decision, tc.expected, `Command '${tc.cmd}' expected ${tc.expected}, got ${agyRes.stdout}`);
    if (tc.mustMatch) {
      assert.match(agyOut.reason, tc.mustMatch);
    }

    // Claude Code PreToolUse Bash payload
    const claudeRes = runNode(hook, [], {
      hook_event_name: "PreToolUse",
      tool_name: "Bash",
      tool_input: { command: tc.cmd },
    });
    assert.equal(claudeRes.status, 0, `Claude hook crashed for '${tc.cmd}': ${claudeRes.stderr}`);
    const claudeOut = JSON.parse(claudeRes.stdout);
    if (tc.expected === "allow") {
      assert.deepEqual(claudeOut, {}, `Claude allow expected {}, got ${claudeRes.stdout}`);
    } else {
      assert.equal(claudeOut.hookSpecificOutput?.hookEventName, "PreToolUse");
      assert.equal(claudeOut.hookSpecificOutput?.permissionDecision, "deny");
      if (tc.mustMatch) {
        assert.match(claudeOut.hookSpecificOutput?.permissionDecisionReason, tc.mustMatch);
      }
    }
  }
});

test("6. session-start.mjs emits valid Antigravity SessionStart injectSteps contract", () => {
  const res = runNode("core/hooks/scripts/session-start.mjs", [], { conversationId: "test-123" });
  assert.equal(res.status, 0);
  const out = JSON.parse(res.stdout);
  assert.ok(Array.isArray(out.injectSteps));
  assert.ok(typeof out.injectSteps[0]?.systemMessage?.systemMessage === "string");
  assert.ok(out.injectSteps[0].systemMessage.systemMessage.includes("MoBrain v2.3 Digital Company OS"));
  assert.ok(out.injectSteps[0].systemMessage.systemMessage.includes("8 departments"));
});

test("7. sync.mjs cleanly generates antigravity, project, and portable targets", () => {
  const tmpRoot = mkdtempSync(path.join(os.tmpdir(), "mobrain-sync-test-"));
  try {
    // 7a: Antigravity target
    const agyDest = path.join(tmpRoot, "agy-plugins");
    const agyRes = runNode("scripts/sync.mjs", ["--target", "antigravity", "--dest", agyDest]);
    assert.equal(agyRes.status, 0, agyRes.stderr);

    const corePluginDir = path.join(agyDest, "mobrain-core");
    const archPluginDir = path.join(agyDest, "mobrain-architect");
    const designPluginDir = path.join(agyDest, "mobrain-design");
    const fePluginDir = path.join(agyDest, "mobrain-frontend");
    const secPluginDir = path.join(agyDest, "mobrain-security");
    const qaPluginDir = path.join(agyDest, "mobrain-qa");
    const seoPluginDir = path.join(agyDest, "mobrain-seo");
    const mktPluginDir = path.join(agyDest, "mobrain-marketing");
    assert.ok(existsSync(path.join(corePluginDir, "plugin.json")));
    assert.ok(existsSync(path.join(corePluginDir, "hooks.json")), "hooks.json must live at plugin root");
    assert.ok(existsSync(path.join(corePluginDir, "hooks", "research-install-gate.mjs")));
    assert.ok(existsSync(path.join(corePluginDir, "hooks", "approved-stack.json")));
    assert.ok(existsSync(path.join(corePluginDir, "rules", "AGENTS.md")));
    assert.ok(existsSync(path.join(corePluginDir, "skills", "mo-ingest", "SKILL.md")));
    assert.ok(existsSync(path.join(corePluginDir, "scripts", "mobrain-lint.mjs")));
    assert.ok(existsSync(path.join(archPluginDir, "plugin.json")));
    assert.ok(existsSync(path.join(archPluginDir, "skills", "mo-arch-init", "SKILL.md")));
    assert.ok(existsSync(path.join(archPluginDir, "agents", "mobrain-architect.md")));
    assert.ok(existsSync(path.join(designPluginDir, "skills", "mo-design-signature", "SKILL.md")));
    assert.ok(existsSync(path.join(designPluginDir, "agents", "mobrain-art-director.md")));
    assert.ok(existsSync(path.join(fePluginDir, "skills", "mo-fe-ia-nav", "SKILL.md")));
    assert.ok(existsSync(path.join(fePluginDir, "agents", "mobrain-frontend-eng.md")));
    assert.ok(existsSync(path.join(secPluginDir, "skills", "mo-sec-shield", "SKILL.md")));
    assert.ok(existsSync(path.join(secPluginDir, "agents", "mobrain-sec-auditor.md")));
    assert.ok(existsSync(path.join(qaPluginDir, "skills", "mo-qa-audit", "SKILL.md")));
    assert.ok(existsSync(path.join(qaPluginDir, "skills", "mo-eval", "SKILL.md")));
    assert.ok(existsSync(path.join(qaPluginDir, "agents", "mobrain-reviewer.md")));
    assert.ok(existsSync(path.join(seoPluginDir, "skills", "mo-seo-tech", "SKILL.md")));
    assert.ok(existsSync(path.join(seoPluginDir, "skills", "mo-seo-content", "SKILL.md")));
    assert.ok(existsSync(path.join(seoPluginDir, "agents", "mobrain-seo-strategist.md")));
    assert.ok(existsSync(path.join(mktPluginDir, "skills", "mo-mkt-copy", "SKILL.md")));
    assert.ok(existsSync(path.join(mktPluginDir, "skills", "mo-mkt-cro", "SKILL.md")));
    assert.ok(existsSync(path.join(mktPluginDir, "agents", "mobrain-growth-marketer.md")));

    const coreManifest = JSON.parse(readFileSync(path.join(corePluginDir, "plugin.json"), "utf8"));
    assert.equal(coreManifest.name, "mobrain-core");
    assert.equal(coreManifest.status, undefined, "Disallowed field 'status' must be stripped");

    // Verify synced hook runs self-contained from plugin directory
    const syncedHookRes = runNode(
      path.join(corePluginDir, "hooks", "research-install-gate.mjs"),
      [],
      { toolCall: { name: "run_command", args: { CommandLine: "pnpm add unlisted-lib-xyz" } } }
    );
    assert.equal(JSON.parse(syncedHookRes.stdout).decision, "deny");

    // 7b: Project target preserves existing AGENTS.md content
    const projDest = path.join(tmpRoot, "sample-next-app");
    mkdirSyncSafe(projDest);
    writeFileSync(path.join(projDest, "AGENTS.md"), "# Next.js Official Docs Pointer\nKeep this intact.\n");
    const projRes = runNode("scripts/sync.mjs", ["--target", "project", "--dest", projDest]);
    assert.equal(projRes.status, 0, projRes.stderr);

    const updatedAgents = readFileSync(path.join(projDest, "AGENTS.md"), "utf8");
    assert.ok(updatedAgents.includes("# Next.js Official Docs Pointer"));
    assert.ok(updatedAgents.includes("<!-- MOBRAIN:START -->"));
    assert.ok(existsSync(path.join(projDest, ".agents", "skills", "mo-seo-tech", "SKILL.md")));
    assert.ok(existsSync(path.join(projDest, ".agents", "skills", "mo-eval", "SKILL.md")));
    assert.ok(existsSync(path.join(projDest, ".agents", "skills", "mo-mkt-copy", "SKILL.md")));
    assert.ok(existsSync(path.join(projDest, ".agents", "agents", "mobrain-architect.md")));
    assert.ok(existsSync(path.join(projDest, ".agents", "agents", "mobrain-seo-strategist.md")));
    assert.ok(existsSync(path.join(projDest, ".agents", "scripts", "mobrain-lint.mjs")));

    // 7c: Portable target
    const portDest = path.join(tmpRoot, "portable-out", "dist");
    const portRes = runNode("scripts/sync.mjs", ["--target", "portable", "--dest", portDest]);
    assert.equal(portRes.status, 0, portRes.stderr);
    assert.ok(existsSync(path.join(portDest, "skills", "mo-brain", "SKILL.md")));
    assert.ok(existsSync(path.join(portDest, "skills", "mo-fe-dashboard", "SKILL.md")));
    assert.ok(existsSync(path.join(portDest, "skills", "mo-ingest", "SKILL.md")));
    assert.ok(existsSync(path.join(portDest, "claude-plugin", ".claude-plugin", "plugin.json")));
    assert.ok(existsSync(path.join(portDest, "claude-plugin", "hooks", "hooks.json")));
    assert.ok(existsSync(path.join(portDest, "claude-plugin", "hooks", "research-install-gate.mjs")));
    assert.ok(existsSync(path.join(portDest, "claude-plugin", "hooks", "approved-stack.json")));
    assert.ok(existsSync(path.join(tmpRoot, "portable-out", ".claude-plugin", "marketplace.json")));

    // 7d: Claude target merges CLAUDE.md + .claude/settings.json idempotently
    const claudeDest = path.join(tmpRoot, "claude-next-app");
    mkdirSyncSafe(path.join(claudeDest, ".claude"), { recursive: true });
    writeFileSync(path.join(claudeDest, ".claude", "settings.json"), JSON.stringify({ customSetting: "keep" }, null, 2));
    const claudeRes1 = runNode("scripts/sync.mjs", ["--target", "claude", "--dest", claudeDest]);
    const claudeRes2 = runNode("scripts/sync.mjs", ["--target", "claude", "--dest", claudeDest]);
    assert.equal(claudeRes1.status, 0, claudeRes1.stderr);
    assert.equal(claudeRes2.status, 0, claudeRes2.stderr);
    assert.ok(existsSync(path.join(claudeDest, ".claude", "skills", "mo-arch-init", "SKILL.md")));
    for (const agentFile of [
      "mobrain-architect.md",
      "mobrain-art-director.md",
      "mobrain-frontend-eng.md",
      "mobrain-sec-auditor.md",
      "mobrain-seo-strategist.md",
      "mobrain-growth-marketer.md",
      "mobrain-reviewer.md",
    ]) {
      assert.ok(existsSync(path.join(claudeDest, ".claude", "agents", agentFile)), `Missing ${agentFile}`);
    }
    assert.ok(existsSync(path.join(claudeDest, ".claude", "hooks", "research-install-gate.mjs")));
    assert.ok(existsSync(path.join(claudeDest, ".claude", "hooks", "approved-stack.json")));
    assert.ok(existsSync(path.join(claudeDest, ".claude", "scripts", "mobrain-lint.mjs")));
    assert.ok(readFileSync(path.join(claudeDest, "CLAUDE.md"), "utf8").includes("<!-- MOBRAIN:START -->"));
    const claudeSettings = JSON.parse(readFileSync(path.join(claudeDest, ".claude", "settings.json"), "utf8"));
    assert.equal(claudeSettings.customSetting, "keep");
    assert.equal(claudeSettings.hooks.PreToolUse.length, 1);
    assert.equal(claudeSettings.hooks.PreToolUse[0].matcher, "Bash");

    // 7e: Cursor target creates .cursor/rules/*.mdc with alwaysApply: true + .agents/skills + AGENTS.md
    const cursorDest = path.join(tmpRoot, "cursor-next-app");
    mkdirSyncSafe(cursorDest);
    const cursorRes = runNode("scripts/sync.mjs", ["--target", "cursor", "--dest", cursorDest]);
    assert.equal(cursorRes.status, 0, cursorRes.stderr);
    const coreMdc = readFileSync(path.join(cursorDest, ".cursor", "rules", "mobrain-core.mdc"), "utf8");
    const designMdc = readFileSync(path.join(cursorDest, ".cursor", "rules", "mobrain-design.mdc"), "utf8");
    assert.match(coreMdc, /^---\ndescription: "/);
    assert.ok(coreMdc.includes("alwaysApply: true"));
    assert.ok(designMdc.includes("alwaysApply: true"));
    for (const modName of ["architect", "frontend", "security", "qa", "seo", "marketing"]) {
      assert.ok(existsSync(path.join(cursorDest, ".cursor", "rules", `mobrain-${modName}.mdc`)));
    }
    assert.ok(existsSync(path.join(cursorDest, ".agents", "skills", "mo-design-system", "SKILL.md")));
    assert.ok(existsSync(path.join(cursorDest, "AGENTS.md")));
  } finally {
    rmSync(tmpRoot, { recursive: true, force: true });
  }
});

import { mkdirSync as mkdirSyncSafe, readdirSync, statSync } from "node:fs";

test("8. bin/mobrain.mjs CLI handles --version, --help, validate, doctor, and lint", () => {
  const cli = "bin/mobrain.mjs";

  const ver = runNode(cli, ["--version"]);
  assert.equal(ver.status, 0);
  assert.match(ver.stdout.trim(), /^\d+\.\d+\.\d+$/);

  const help = runNode(cli, ["--help"]);
  assert.equal(help.status, 0);
  assert.match(help.stdout, /Commands:/);

  const val = runNode(cli, ["validate"]);
  assert.equal(val.status, 0);
  assert.match(val.stdout, /MoBrain Validation PASSED/);

  const doc = runNode(cli, ["doctor", "--json"]);
  assert.equal(doc.status, 0);
  const report = JSON.parse(doc.stdout);
  for (const modName of ["core", "architect", "design", "frontend", "security", "qa", "seo", "marketing"]) {
    assert.ok(report.activeModules.includes(modName), `Missing active module ${modName}`);
  }
  assert.ok(report.divisions?.growth?.active?.includes("seo"));
  assert.ok(report.divisions?.growth?.active?.includes("marketing"));
  assert.equal(report.validation.valid, true);

  const cleanLint = runNode(cli, ["lint", path.join(REPO_ROOT, "tests/fixtures/clean-mobrain-site"), "--strict"]);
  assert.equal(cleanLint.status, 0);

  const tmpInstallRoot = mkdtempSync(path.join(os.tmpdir(), "mobrain-cli-install-"));
  try {
    // Default `install` targets universal project (.agents/skills + AGENTS.md + linter)
    const tmpDefaultProj = path.join(tmpInstallRoot, "default-proj");
    mkdirSyncSafe(tmpDefaultProj, { recursive: true });
    const defaultInstall = runNode(cli, ["install", "--dest", tmpDefaultProj]);
    assert.equal(defaultInstall.status, 0, defaultInstall.stderr);
    assert.match(defaultInstall.stdout, /installed into project/);
    assert.ok(existsSync(path.join(tmpDefaultProj, ".agents", "skills", "mo-arch-init", "SKILL.md")));
    assert.ok(existsSync(path.join(tmpDefaultProj, ".agents", "scripts", "mobrain-lint.mjs")));
    assert.ok(existsSync(path.join(tmpDefaultProj, "AGENTS.md")));

    // Explicit --antigravity flag
    const tmpAgy = path.join(tmpInstallRoot, "agy");
    const agyInstall = runNode(cli, ["install", "--antigravity", "--dest", tmpAgy]);
    assert.equal(agyInstall.status, 0, agyInstall.stderr);
    assert.match(agyInstall.stdout, /installed for Antigravity/);
    assert.ok(existsSync(path.join(tmpAgy, "mobrain-core", "hooks.json")));
    for (const pluginName of [
      "mobrain-architect",
      "mobrain-design",
      "mobrain-frontend",
      "mobrain-security",
      "mobrain-qa",
      "mobrain-seo",
      "mobrain-marketing",
    ]) {
      assert.ok(existsSync(path.join(tmpAgy, pluginName, "plugin.json")), `Missing ${pluginName}/plugin.json`);
    }

    // Explicit --claude flag
    const tmpClaude = path.join(tmpInstallRoot, "claude");
    mkdirSyncSafe(tmpClaude, { recursive: true });
    const claudeInstall = runNode(cli, ["install", "--claude", "--dest", tmpClaude]);
    assert.equal(claudeInstall.status, 0, claudeInstall.stderr);
    assert.match(claudeInstall.stdout, /installed for Claude Code/);
    assert.ok(existsSync(path.join(tmpClaude, ".claude", "settings.json")));
    assert.ok(existsSync(path.join(tmpClaude, ".claude", "hooks", "research-install-gate.mjs")));
    assert.ok(existsSync(path.join(tmpClaude, "CLAUDE.md")));

    // Explicit --cursor flag
    const tmpCursor = path.join(tmpInstallRoot, "cursor");
    mkdirSyncSafe(tmpCursor, { recursive: true });
    const cursorInstall = runNode(cli, ["install", "--cursor", "--dest", tmpCursor]);
    assert.equal(cursorInstall.status, 0, cursorInstall.stderr);
    assert.match(cursorInstall.stdout, /installed for Cursor/);
    assert.ok(existsSync(path.join(tmpCursor, ".cursor", "rules", "mobrain-core.mdc")));
    assert.ok(existsSync(path.join(tmpCursor, ".cursor", "rules", "mobrain-design.mdc")));
    assert.ok(existsSync(path.join(tmpCursor, "AGENTS.md")));

    // Explicit --codex flag
    const tmpCodex = path.join(tmpInstallRoot, "codex");
    mkdirSyncSafe(tmpCodex, { recursive: true });
    const codexInstall = runNode(cli, ["install", "--codex", "--dest", tmpCodex]);
    assert.equal(codexInstall.status, 0, codexInstall.stderr);
    assert.match(codexInstall.stdout, /installed for Codex/);
    assert.ok(existsSync(path.join(tmpCodex, ".agents", "skills", "mo-arch-init", "SKILL.md")));
    assert.ok(existsSync(path.join(tmpCodex, "AGENTS.md")));
  } finally {
    rmSync(tmpInstallRoot, { recursive: true, force: true });
  }
});

test("9. portability check ensures zero hardcoded /home/ paths in source files", () => {
  const roots = [
    "bin",
    "config",
    "core",
    "modules",
    "scripts",
    "docs",
    "mobrain.config.json",
    "package.json",
    "README.md",
  ];
  const hits = [];

  function scanPath(target) {
    const full = path.join(REPO_ROOT, target);
    if (!existsSync(full)) return;
    const st = statSync(full);
    if (st.isDirectory()) {
      for (const entry of readdirSync(full)) {
        scanPath(path.join(target, entry));
      }
    } else if (st.isFile()) {
      const content = readFileSync(full, "utf8");
      if (/\/home\/[A-Za-z0-9_.-]+/.test(content)) {
        hits.push(target);
      }
    }
  }

  for (const r of roots) scanPath(r);
  assert.deepEqual(hits, [], `Found hardcoded /home/ path(s) in: ${hits.join(", ")}`);
});

test("10. mobrain-lint handles real-world Next.js edge cases cleanly without false positives", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-edge-cases-"));
  try {
    const writeRel = (rel, content) => {
      const full = path.join(tmpDir, rel);
      mkdirSyncSafe(path.dirname(full), { recursive: true });
      writeFileSync(full, content);
    };

    // 1. Generated shadcn primitives under components/ui/ exempt from R06, R13, P03
    writeRel(
      "components/ui/sheet.tsx",
      `export function SheetPanel() {
  return <div className="fixed left-0 top-0 transition-all animate-pulse">Drawer</div>;
}
`
    );

    // 2. Symmetric centering left-1/2 and left-[50%] should NOT trigger R06
    writeRel(
      "components/site/Hero.tsx",
      `export function Hero() {
  return (
    <section className="relative">
      <div className="absolute left-1/2 -translate-x-1/2">Centered 1</div>
      <div className="absolute left-[50%] right-[50%]">Centered 2</div>
    </section>
  );
}
`
    );

    // 3. Admin page under app/admin/page.tsx with "use client" must NOT trigger R16
    writeRel(
      "app/admin/page.tsx",
      `"use client";
export default function AdminDashboard() {
  return <main><h1>Admin Overview</h1></main>;
}
`
    );

    // 4. Bilingual app/[locale]/layout.tsx exporting generateMetadata satisfies F05
    writeRel(
      "app/layout.tsx",
      `export default function RootPassThrough({ children }: { children: React.ReactNode }) {
  return children;
}
`
    );
    writeRel(
      "app/[locale]/layout.tsx",
      `import { Plus_Jakarta_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
export async function generateMetadata() {
  return { title: "MoBrain Studio" };
}
export default function LocaleLayout({ children }: { children: React.ReactNode }) {
  return <html><body>{children}</body></html>;
}
`
    );
    writeRel("app/sitemap.ts", `export default function sitemap() { return []; }\n`);
    writeRel("app/robots.ts", `export default function robots() { return { rules: [] }; }\n`);

    // 5. Server Action using createProtectedAction + z.object satisfies F12
    writeRel(
      "app/actions/create.ts",
      `"use server";
import { z } from "zod";
import { createProtectedAction } from "@/lib/safe-action";
const InputSchema = z.object({ title: z.string().min(1) });
export const createItem = createProtectedAction(InputSchema, async (data) => data);
`
    );

    // 6. Navbar importing ONLY useLenis from lenis/react must NOT trigger P04
    writeRel(
      "components/site/Navbar.tsx",
      `"use client";
import { useLenis } from "lenis/react";
export function Navbar() {
  const lenis = useLenis();
  return <nav><button onClick={() => lenis?.stop()}>Menu</button></nav>;
}
`
    );

    const cleanRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(cleanRes.status, 0, `Expected exit 0 on edge cases, got ${cleanRes.status}:\n${cleanRes.stdout}`);
    const cleanReport = JSON.parse(cleanRes.stdout);
    assert.equal(cleanReport.findings.length, 0, `Unexpected findings: ${JSON.stringify(cleanReport.findings)}`);

    // 7. Floor rules (like F04 lucide-react) MUST still fail inside components/ui/
    writeRel(
      "components/ui/bad-icon.tsx",
      `import { Home } from "lucide-react";
export function BadIcon() {
  return <Home />;
}
`
    );
    const floorRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(floorRes.status, 2, `Expected exit 2 when components/ui imports lucide-react, got ${floorRes.status}`);
    const floorIds = new Set(JSON.parse(floorRes.stdout).findings.map((f) => f.id));
    assert.ok(floorIds.has("F04-ICON-LIBRARY-DRIFT"));
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("11. unpacked npm tarball runs validate, doctor, and install --project self-contained", () => {
  const tmpPackDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-pack-test-"));
  try {
    const packRes = spawnSync("npm", ["pack", "--pack-destination", tmpPackDir], {
      cwd: REPO_ROOT,
      encoding: "utf8",
    });
    assert.equal(packRes.status, 0, `npm pack failed:\n${packRes.stdout}\n${packRes.stderr}`);
    const tgzName = readdirSync(tmpPackDir).find((f) => f.endsWith(".tgz"));
    assert.ok(tgzName, "Expected .tgz output from npm pack");

    const unpackedDir = path.join(tmpPackDir, "unpacked");
    mkdirSyncSafe(unpackedDir, { recursive: true });
    const tarRes = spawnSync("tar", ["-xzf", path.join(tmpPackDir, tgzName), "-C", unpackedDir], {
      encoding: "utf8",
    });
    assert.equal(tarRes.status, 0, `tar extract failed:\n${tarRes.stderr}`);

    const pkgCli = path.join(unpackedDir, "package", "bin", "mobrain.mjs");
    const valRes = spawnSync(process.execPath, [pkgCli, "validate"], { encoding: "utf8" });
    assert.equal(valRes.status, 0, `Tarball validate failed:\n${valRes.stdout}\n${valRes.stderr}`);
    assert.match(valRes.stdout, /MoBrain Validation PASSED/);

    const docRes = spawnSync(process.execPath, [pkgCli, "doctor", "--json"], { encoding: "utf8" });
    assert.equal(docRes.status, 0, `Tarball doctor failed:\n${docRes.stdout}\n${docRes.stderr}`);
    const docReport = JSON.parse(docRes.stdout);
    assert.equal(docReport.validation.valid, true);

    const targetProj = path.join(tmpPackDir, "target-proj");
    mkdirSyncSafe(targetProj, { recursive: true });
    const instRes = spawnSync(process.execPath, [pkgCli, "install", "--project", "--dest", targetProj], {
      encoding: "utf8",
    });
    assert.equal(instRes.status, 0, `Tarball install --project failed:\n${instRes.stderr}`);
    assert.ok(existsSync(path.join(targetProj, ".agents", "skills", "mo-arch-init", "SKILL.md")));
    assert.ok(existsSync(path.join(targetProj, "AGENTS.md")));
  } finally {
    rmSync(tmpPackDir, { recursive: true, force: true });
  }
});

test("12. starter Geist font, bare fontless root layout, and short hero trigger R09, P08, P09", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-v16-gates-"));
  try {
    mkdirSyncSafe(path.join(tmpDir, "app"), { recursive: true });
    writeFileSync(
      path.join(tmpDir, "app", "layout.tsx"),
      `import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
const geist = Geist({ subsets: ["latin"] });
const mono = Geist_Mono({ subsets: ["latin"] });
export const metadata: Metadata = { title: "Demo" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={geist.className}>{children}</body></html>;
}
`
    );
    writeFileSync(
      path.join(tmpDir, "app", "sitemap.ts"),
      `export default function sitemap() { return []; }\n`
    );
    writeFileSync(
      path.join(tmpDir, "app", "robots.ts"),
      `export default function robots() { return { rules: [] }; }\n`
    );
    writeFileSync(
      path.join(tmpDir, "app", "page.tsx"),
      `export default function HomePage() {
  return <main className="py-12"><h1>Short Hero</h1></main>;
}
`
    );
    const res = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(res.status, 1, `Expected exit 1 under --strict for R09 starter Geist font, got ${res.status}`);
    const ids = new Set(JSON.parse(res.stdout).findings.map((f) => f.id));
    assert.ok(ids.has("R09-UNTOUCHED-INTER-FONT"), "Geist starter font must fail R09");
    assert.ok(ids.has("P08-HERO-NOT-FULL-VIEWPORT"), "Short non-100svh hero must fail P08");
    assert.ok(ids.has("P09-MISSING-DISPLAY-BODY-FONT-PAIRING"), "Zero bespoke non-starter fonts must fail P09");
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("13. RTL directional icon rules (R17) and bilingual html dir client-sync (R18) catch mistakes cleanly", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-v18-rtl-"));
  try {
    mkdirSyncSafe(path.join(tmpDir, "app", "[locale]"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "components"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "public", "images"), { recursive: true });
    writeFileSync(path.join(tmpDir, "public", "images", "hero.png"), "stub");
    writeFileSync(path.join(tmpDir, "app", "sitemap.ts"), "export default function s(){return [];}\n");
    writeFileSync(path.join(tmpDir, "app", "robots.ts"), "export default function r(){return {rules:[]};}\n");
    writeFileSync(
      path.join(tmpDir, "app", "layout.tsx"),
      `import { Alexandria, Readex_Pro, Bricolage_Grotesque, Outfit } from "next/font/google";
export const metadata = { title: "Radd" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
`
    );
    writeFileSync(
      path.join(tmpDir, "app", "[locale]", "layout.tsx"),
      `export default function L({ children }: { children: React.ReactNode }) { return children; }\n`
    );
    writeFileSync(
      path.join(tmpDir, "app", "[locale]", "page.tsx"),
      `import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";
export default function Page() {
  return (
    <main className="min-h-[100svh]">
      <h1>مرحبا</h1>
      <ArrowRight className="size-4" />
      <Check className="size-4 rtl:rotate-180" />
    </main>
  );
}
`
    );

    const failRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(failRes.status, 1, `Expected exit 1 under --strict, got ${failRes.status}`);
    const failIds = new Set(JSON.parse(failRes.stdout).findings.map((f) => f.id));
    assert.ok(failIds.has("R17-RTL-DIRECTIONAL-ICON"), "Missing rtl:rotate-180 or flipped Check must trigger R17");
    assert.ok(failIds.has("R18-STALE-HTML-DIR-SYNC"), "Missing document.documentElement.dir sync must trigger R18");

    // Fix both issues
    writeFileSync(
      path.join(tmpDir, "components", "Navbar.tsx"),
      `"use client";
import { useEffect } from "react";
export function Navbar({ locale }: { locale: "ar" | "en" }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);
  return <nav />;
}
`
    );
    writeFileSync(
      path.join(tmpDir, "app", "[locale]", "page.tsx"),
      `import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";
export default function Page() {
  return (
    <main className="min-h-[100svh]">
      <h1>مرحبا</h1>
      <ArrowRight className="size-4 rtl:rotate-180" />
      <Check className="size-4" />
    </main>
  );
}
`
    );

    const passRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(passRes.status, 0, `Expected exit 0 once fixed, got ${passRes.status}:\n${passRes.stdout}`);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("14. Arabic tight line-height & unprefixed tracking-tight trigger R19 while ltr:-scoped rhythm passes", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-v19-arabic-type-"));
  try {
    mkdirSyncSafe(path.join(tmpDir, "app"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "public", "images"), { recursive: true });
    writeFileSync(path.join(tmpDir, "public", "images", "hero.png"), "stub");
    writeFileSync(path.join(tmpDir, "app", "sitemap.ts"), "export default function s(){return [];}\n");
    writeFileSync(path.join(tmpDir, "app", "robots.ts"), "export default function r(){return {rules:[]};}\n");
    writeFileSync(
      path.join(tmpDir, "app", "layout.tsx"),
      `import { Alexandria, Readex_Pro, Bricolage_Grotesque, Outfit } from "next/font/google";
export const metadata = { title: "Radd" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
`
    );
    writeFileSync(
      path.join(tmpDir, "app", "page.tsx"),
      `export default function Page() {
  return (
    <main className="min-h-[100svh]">
      <h1 className="text-5xl leading-[1.16]">اجعل خدمة عملائك منظّمة</h1>
      <h2 className="text-3xl leading-tight tracking-tight">عنوان فرعي متداخل</h2>
    </main>
  );
}
`
    );

    const failRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(failRes.status, 1, `Expected exit 1 under --strict, got ${failRes.status}`);
    const failIds = new Set(JSON.parse(failRes.stdout).findings.map((f) => f.id));
    assert.ok(failIds.has("R19-ARABIC-TIGHT-TYPOGRAPHY"), "Tight Arabic leading/tracking must trigger R19");

    writeFileSync(
      path.join(tmpDir, "app", "page.tsx"),
      `export default function Page() {
  return (
    <main className="min-h-[100svh]">
      <h1 className="text-5xl leading-[1.38] ltr:leading-[1.06] ltr:tracking-[-0.03em]">اجعل خدمة عملائك منظّمة</h1>
      <h2 className="text-3xl leading-[1.42] ltr:leading-tight ltr:tracking-tight">عنوان فرعي متزن</h2>
    </main>
  );
}
`
    );

    const passRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(passRes.status, 0, `Expected exit 0 with proper Arabic rhythm, got ${passRes.status}:\n${passRes.stdout}`);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("15. interactive hover without transition (0ms snap) or >=500ms triggers P10 while duration-200 ease-out passes", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-v110-hover-hygiene-"));
  try {
    mkdirSyncSafe(path.join(tmpDir, "app"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "public", "images"), { recursive: true });
    writeFileSync(path.join(tmpDir, "public", "images", "hero.png"), "stub");
    writeFileSync(path.join(tmpDir, "app", "sitemap.ts"), "export default function s(){return [];}\n");
    writeFileSync(path.join(tmpDir, "app", "robots.ts"), "export default function r(){return {rules:[]};}\n");
    writeFileSync(
      path.join(tmpDir, "app", "layout.tsx"),
      `import { Alexandria, Readex_Pro, Bricolage_Grotesque, Outfit } from "next/font/google";
export const metadata = { title: "Radd" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" dir="ltr"><body>{children}</body></html>;
}
`
    );
    writeFileSync(
      path.join(tmpDir, "app", "page.tsx"),
      `import Link from "next/link";
export default function Page() {
  return (
    <main className="min-h-[100svh]">
      <h1>Crisp Motion</h1>
      <button onClick={() => {}} className="bg-black hover:bg-emerald-600">Snap</button>
      <Link href="/pricing" className="transition-colors duration-700 hover:text-emerald-600">Slow</Link>
    </main>
  );
}
`
    );

    const failRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(failRes.status, 0, "P10 is Finish tier (exit 0 unless counts checked)");
    const failReport = JSON.parse(failRes.stdout);
    const p10Findings = failReport.findings.filter((f) => f.id === "P10-HOVER-TRANSITION-HYGIENE");
    assert.equal(p10Findings.length, 2, `Expected 2 P10 findings (0ms snap + 700ms slow), got ${p10Findings.length}`);

    writeFileSync(
      path.join(tmpDir, "app", "page.tsx"),
      `import Link from "next/link";
export default function Page() {
  return (
    <main className="min-h-[100svh]">
      <h1>Crisp Motion</h1>
      <button onClick={() => {}} className="bg-black transition-colors duration-200 ease-out hover:bg-emerald-600">Crisp</button>
      <Link href="/pricing" className="transition-colors duration-200 ease-out hover:text-emerald-600">Crisp Link</Link>
    </main>
  );
}
`
    );

    const passRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(passRes.status, 0);
    const passReport = JSON.parse(passRes.stdout);
    assert.equal(passReport.counts.floor, 0);
    assert.equal(passReport.counts.reflex, 0);
    assert.equal(passReport.counts.finish, 0, `Expected 0 finish findings, got: ${JSON.stringify(passReport.findings)}`);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("16. P11 catches persistent clipPath: inset(0%) cropping serif descenders/card borders", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-p11-"));
  try {
    mkdirSyncSafe(path.join(tmpDir, "app"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "public", "images"), { recursive: true });
    writeFileSync(path.join(tmpDir, "public", "images", "studio.jpg"), "img");
    writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ dependencies: { next: "16.0.0", motion: "12.0.0" } })
    );
    writeFileSync(path.join(tmpDir, "app", "sitemap.ts"), "export default function sitemap() { return []; }\n");
    writeFileSync(path.join(tmpDir, "app", "robots.ts"), "export default function robots() { return { rules: {} }; }\n");
    writeFileSync(
      path.join(tmpDir, "app", "layout.tsx"),
      `import { Alexandria, Readex_Pro, Bricolage_Grotesque, Outfit } from "next/font/google";
export const metadata = { title: "Sanad" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" dir="ltr"><body>{children}</body></html>;
}
`
    );
    writeFileSync(
      path.join(tmpDir, "app", "page.tsx"),
      `"use client";
import { m, LazyMotion, domAnimation, useReducedMotion } from "motion/react";
export function Reveal({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  if (reduced) return <div>{children}</div>;
  return (
    <LazyMotion features={domAnimation} strict>
      <m.div initial={{ opacity: 0, clipPath: "inset(0 0 18% 0)", y: 16 }} whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)", y: 0 }}>
        {children}
      </m.div>
    </LazyMotion>
  );
}
export default function Page() {
  return <main className="min-h-[100svh]"><h1>Aging</h1><Reveal><h2>Heading with g descender</h2></Reveal></main>;
}
`
    );

    const failRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    const failReport = JSON.parse(failRes.stdout);
    const p11Findings = failReport.findings.filter((f) => f.id === "P11-PERSISTENT-CLIPPATH-CROP");
    assert.equal(p11Findings.length, 1, `Expected 1 P11 finding, got ${p11Findings.length}`);

    writeFileSync(
      path.join(tmpDir, "app", "page.tsx"),
      `"use client";
import { m, LazyMotion, domAnimation, useReducedMotion } from "motion/react";
export function Reveal({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  if (reduced) return <div>{children}</div>;
  return (
    <LazyMotion features={domAnimation} strict>
      <m.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}>
        {children}
      </m.div>
    </LazyMotion>
  );
}
export default function Page() {
  return <main className="min-h-[100svh]"><h1>Aging</h1><Reveal><h2>Heading with g descender</h2></Reveal></main>;
}
`
    );

    const passRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    const passReport = JSON.parse(passRes.stdout);
    const p11Pass = passReport.findings.filter((f) => f.id === "P11-PERSISTENT-CLIPPATH-CROP");
    assert.equal(p11Pass.length, 0, `Expected 0 P11 findings after cleanup, got ${JSON.stringify(p11Pass)}`);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("17. R20 catches unoptimized <canvas>/WebGL animation without DPR cap + offscreen pause", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-r20-"));
  try {
    mkdirSyncSafe(path.join(tmpDir, "components"), { recursive: true });
    writeFileSync(
      path.join(tmpDir, "components", "HeavyCanvas.tsx"),
      `"use client";
import { useEffect, useRef } from "react";
export function HeavyCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    let raf = 0;
    const draw = () => { if (ctx) ctx.clearRect(0, 0, 10, 10); raf = requestAnimationFrame(draw); };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} />;
}
`
    );

    const failRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(failRes.status, 1, "R20 is Reflex tier (exit 1 with --strict)");
    const failReport = JSON.parse(failRes.stdout);
    const r20 = failReport.findings.filter((f) => f.id === "R20-UNOPTIMIZED-CANVAS-OR-WEBGL");
    assert.equal(r20.length, 1, `Expected 1 R20 finding, got ${r20.length}`);

    writeFileSync(
      path.join(tmpDir, "components", "HeavyCanvas.tsx"),
      `"use client";
import { useEffect, useRef } from "react";
export function HeavyCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let visible = true;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    const draw = () => {
      if (!visible || document.hidden) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return <canvas ref={ref} />;
}
`
    );

    const passRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    const passReport = JSON.parse(passRes.stdout);
    const r20Pass = passReport.findings.filter((f) => f.id === "R20-UNOPTIMIZED-CANVAS-OR-WEBGL");
    assert.equal(r20Pass.length, 0, `Expected 0 R20 findings when guarded, got ${JSON.stringify(r20Pass)}`);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("18. P12 flags multi-section static sites lacking signature 60fps interactive primitives", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-p12-"));
  try {
    mkdirSyncSafe(path.join(tmpDir, "app"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "public", "images"), { recursive: true });
    writeFileSync(path.join(tmpDir, "public", "images", "hero.jpg"), "img");
    writeFileSync(path.join(tmpDir, "app", "sitemap.ts"), "export default function s(){return [];}\n");
    writeFileSync(path.join(tmpDir, "app", "robots.ts"), "export default function r(){return {rules:[]};}\n");
    writeFileSync(
      path.join(tmpDir, "app", "layout.tsx"),
      `import { Alexandria, Readex_Pro, Bricolage_Grotesque, Outfit } from "next/font/google";
export const metadata = { title: "Studio" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" dir="ltr"><body>{children}</body></html>;
}
`
    );
    writeFileSync(
      path.join(tmpDir, "app", "page.tsx"),
      `export default function Page() {
  return (
    <main className="min-h-[100svh]">
      <section><h1>Hero</h1></section>
      <section><h2>Static Box 1</h2></section>
      <section><h2>Static Box 2</h2></section>
      <section><h2>Static Box 3</h2></section>
    </main>
  );
}
`
    );

    const failRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    const failReport = JSON.parse(failRes.stdout);
    const p12 = failReport.findings.filter((f) => f.id === "P12-MISSING-SIGNATURE-INTERACTIVE-CRAFT");
    assert.equal(p12.length, 1, `Expected 1 P12 finding on multi-section static site, got ${p12.length}`);

    mkdirSyncSafe(path.join(tmpDir, "components"), { recursive: true });
    writeFileSync(
      path.join(tmpDir, "components", "SignatureStage.tsx"),
      `"use client";
import { LazyMotion, domAnimation, m, useScroll, useTransform } from "motion/react";
export function SignatureStage() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 20]);
  return (
    <LazyMotion features={domAnimation} strict>
      <div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--mx", \`\${e.clientX - r.left}px\`);
        }}
      >
        <m.div style={{ y }} layoutId="active-tab">Live</m.div>
      </div>
    </LazyMotion>
  );
}
`
    );

    const passRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    const passReport = JSON.parse(passRes.stdout);
    const p12Pass = passReport.findings.filter((f) => f.id === "P12-MISSING-SIGNATURE-INTERACTIVE-CRAFT");
    assert.equal(p12Pass.length, 0, `Expected 0 P12 findings once signature primitives exist, got ${JSON.stringify(p12Pass)}`);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("19. P13 catches static wallpaper Hero sections and passes Living Hero choreography", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-p13-"));
  try {
    mkdirSyncSafe(path.join(tmpDir, "app"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "components"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "public", "images"), { recursive: true });
    writeFileSync(path.join(tmpDir, "public", "images", "hero.jpg"), "img");
    writeFileSync(path.join(tmpDir, "app", "sitemap.ts"), "export default function s(){return [];}\n");
    writeFileSync(path.join(tmpDir, "app", "robots.ts"), "export default function r(){return {rules:[]};}\n");
    writeFileSync(
      path.join(tmpDir, "app", "layout.tsx"),
      `import { Alexandria, Readex_Pro, Bricolage_Grotesque, Outfit } from "next/font/google";
export const metadata = { title: "Living" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" dir="ltr"><body>{children}</body></html>;
}
`
    );
    writeFileSync(
      path.join(tmpDir, "components", "HeroStage.tsx"),
      `export function HeroStage() {
  return <section className="min-h-[100svh]"><h1>Static Hero</h1></section>;
}
`
    );
    writeFileSync(
      path.join(tmpDir, "app", "page.tsx"),
      `import { HeroStage } from "@/components/HeroStage";
export default function Page() {
  return (
    <main>
      <HeroStage />
      <section><h2>One</h2></section>
      <section><h2>Two</h2></section>
    </main>
  );
}
`
    );

    const failRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    const failReport = JSON.parse(failRes.stdout);
    const p13 = failReport.findings.filter((f) => f.id === "P13-STATIC-HERO-STAGE");
    assert.equal(p13.length, 1, `Expected 1 P13 finding on static Hero, got ${p13.length}`);

    writeFileSync(
      path.join(tmpDir, "components", "HeroStage.tsx"),
      `"use client";
import { useState } from "react";
export function HeroStage() {
  const [scene, setScene] = useState(0);
  return (
    <section className="min-h-[100svh] border-beam bg-stone-950">
      <h1>Living Hero {scene}</h1>
      <button type="button" onClick={() => setScene(1)} className="transition-colors duration-200 ease-out hover:bg-white/10">Next Scene</button>
    </section>
  );
}
`
    );

    const passRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    const passReport = JSON.parse(passRes.stdout);
    const p13Pass = passReport.findings.filter((f) => f.id === "P13-STATIC-HERO-STAGE");
    assert.equal(p13Pass.length, 0, `Expected 0 P13 findings with Living Hero, got ${JSON.stringify(p13Pass)}`);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("20. Lean AGENTS.md token budget across all 8 departments, crisp skill descriptions, and Living Hero defaults", () => {
  const agentFiles = [
    "core/rules/AGENTS.md",
    "modules/architect/rules/AGENTS.md",
    "modules/design/rules/AGENTS.md",
    "modules/frontend/rules/AGENTS.md",
    "modules/security/rules/AGENTS.md",
    "modules/qa/rules/AGENTS.md",
    "modules/seo/rules/AGENTS.md",
    "modules/marketing/rules/AGENTS.md",
  ];
  const totalBytes = agentFiles.reduce(
    (sum, rel) => sum + Buffer.byteLength(readFileSync(path.join(REPO_ROOT, rel), "utf8"), "utf8"),
    0
  );
  assert.ok(totalBytes <= 5500, `Combined AGENTS.md exceeded 5500 bytes (${totalBytes})`);

  const sigMd = readFileSync(path.join(REPO_ROOT, "modules/design/skills/mo-design-signature/SKILL.md"), "utf8");
  assert.match(sigMd, /HERO_ALIVE=8/);
  assert.match(sigMd, /living-hero-choreography\.md/);
  assert.match(sigMd, /bolder/);
  assert.match(sigMd, /overdrive/);
});

test("21. R21 catches paint-thrashing @property gradients, section pointermove CSS vars, and stacked Hero backdrop blurs", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-r21-"));
  try {
    mkdirSyncSafe(path.join(tmpDir, "app"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "components"), { recursive: true });
    writeFileSync(
      path.join(tmpDir, "app", "globals.css"),
      `@property --beam-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
@keyframes beam-spin { to { --beam-angle: 360deg; } }
.beam::before { background: conic-gradient(from var(--beam-angle), transparent, #c8a880, transparent); animation: beam-spin 7s linear infinite; }
`
    );
    writeFileSync(
      path.join(tmpDir, "components", "HeroStage.tsx"),
      `"use client";
export function HeroStage() {
  return (
    <section
      onPointerMove={(e) => e.currentTarget.style.setProperty("--hx", \`\${e.clientX}px\`)}
      className="min-h-[100svh]"
    >
      <div className="backdrop-blur-md">One</div>
      <div className="backdrop-blur-md">Two</div>
    </section>
  );
}
`
    );

    const failRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(failRes.status, 1, "R21 is Reflex tier (exit 1 with --strict)");
    const failReport = JSON.parse(failRes.stdout);
    const r21 = failReport.findings.filter((f) => f.id === "R21-PAINT-THRASH-EFFECTS");
    assert.equal(r21.length, 3, `Expected 3 R21 findings (CSS @property + section pointermove + Hero blur stack), got ${r21.length}: ${JSON.stringify(r21)}`);

    writeFileSync(
      path.join(tmpDir, "app", "globals.css"),
      `.border-beam { position: relative; }
.border-beam::before { content: ""; position: absolute; inset-inline: 16px; top: 0; height: 1px; background: linear-gradient(90deg, transparent, #c8a880, transparent); opacity: 0.72; transition: opacity 200ms ease-out; }
`
    );
    writeFileSync(
      path.join(tmpDir, "components", "HeroStage.tsx"),
      `"use client";
import { useState } from "react";
export function HeroStage() {
  const [scene, setScene] = useState(0);
  return (
    <section className="min-h-[100svh] border-beam bg-stone-950">
      <div className="bg-stone-900/90">Matte Plate {scene}</div>
      <button type="button" onClick={() => setScene(1)} className="transition-colors duration-200 ease-out hover:bg-white/10">Next</button>
    </section>
  );
}
`
    );

    const passRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(passRes.status, 0, `Expected exit 0 after zero-paint cleanup, got ${passRes.status}:\n${passRes.stdout}`);
    const passReport = JSON.parse(passRes.stdout);
    assert.equal(passReport.counts.reflex, 0);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("22. R22 catches Lenis mounted without Next.js route-change scroll-to-top reset", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-r22-"));
  try {
    mkdirSyncSafe(path.join(tmpDir, "components", "site"), { recursive: true });
    writeFileSync(
      path.join(tmpDir, "components", "site", "MotionShell.tsx"),
      `"use client";
import { useEffect } from "react";
import Lenis from "lenis";
export function MotionShell() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, syncTouch: false });
    return () => lenis.destroy();
  }, []);
  return null;
}
`
    );

    const failRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(failRes.status, 1, "R22 is Reflex tier (exit 1 with --strict)");
    const failReport = JSON.parse(failRes.stdout);
    const r22 = failReport.findings.filter((f) => f.id === "R22-LENIS-MISSING-ROUTE-SCROLL-RESET");
    assert.equal(r22.length, 1, `Expected 1 R22 finding, got ${r22.length}`);

    writeFileSync(
      path.join(tmpDir, "components", "site", "MotionShell.tsx"),
      `"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
export function MotionShell() {
  const pathname = usePathname();
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, syncTouch: false });
    lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return () => lenis.destroy();
  }, [pathname]);
  return null;
}
`
    );

    const passRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(passRes.status, 0, `Expected exit 0 once usePathname + scrollTo(0) reset added, got ${passRes.status}:\n${passRes.stdout}`);
    const passReport = JSON.parse(passRes.stdout);
    const r22Pass = passReport.findings.filter((f) => f.id === "R22-LENIS-MISSING-ROUTE-SCROLL-RESET");
    assert.equal(r22Pass.length, 0);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("23. Company OS v2.2 structure (5 divisions, 8 active departments, 21 skills, 7 specialists, Harness & mo-eval, & Material Flask DNA)", () => {
  const cfg = JSON.parse(readFileSync(path.join(REPO_ROOT, "mobrain.config.json"), "utf8"));
  const entries = Object.entries(cfg.modules);
  assert.equal(entries.length, 15, `Expected 15 modules configured, got ${entries.length}`);
  const activeNames = entries.filter(([, m]) => m.status === "active").map(([name]) => name);
  assert.deepEqual(activeNames, ["core", "architect", "design", "frontend", "security", "qa", "seo", "marketing"]);
  const plannedNames = entries.filter(([, m]) => m.status !== "active").map(([name]) => name);
  assert.deepEqual(plannedNames, [
    "devops-deploy",
    "ai-agents",
    "mobile",
    "content-social",
    "paid-media",
    "product-strategy",
    "sales-ops",
  ]);
  for (const [name, m] of entries) {
    assert.ok(["core", "engineering", "design", "growth", "business"].includes(m.division), `Invalid division on ${name}: ${m.division}`);
  }

  const expectedSkills = [
    "core/skills/mo-brain/SKILL.md",
    "core/skills/mo-grill/SKILL.md",
    "core/skills/mo-ingest/SKILL.md",
    "core/skills/mo-learn/SKILL.md",
    "modules/architect/skills/mo-arch-init/SKILL.md",
    "modules/architect/skills/mo-arch-backend/SKILL.md",
    "modules/architect/skills/mo-research-pkg/SKILL.md",
    "modules/design/skills/mo-design-system/SKILL.md",
    "modules/design/skills/mo-design-signature/SKILL.md",
    "modules/design/skills/mo-design-motion/SKILL.md",
    "modules/design/skills/mo-taste-add/SKILL.md",
    "modules/frontend/skills/mo-fe-ia-nav/SKILL.md",
    "modules/frontend/skills/mo-fe-dashboard/SKILL.md",
    "modules/security/skills/mo-sec-shield/SKILL.md",
    "modules/qa/skills/mo-review/SKILL.md",
    "modules/qa/skills/mo-qa-audit/SKILL.md",
    "modules/qa/skills/mo-eval/SKILL.md",
    "modules/seo/skills/mo-seo-tech/SKILL.md",
    "modules/seo/skills/mo-seo-content/SKILL.md",
    "modules/marketing/skills/mo-mkt-copy/SKILL.md",
    "modules/marketing/skills/mo-mkt-cro/SKILL.md",
  ];
  for (const rel of expectedSkills) {
    assert.ok(existsSync(path.join(REPO_ROOT, rel)), `Expected skill ${rel} to exist`);
  }
  assert.equal(existsSync(path.join(REPO_ROOT, "modules/frontend/skills/mo-fe-seo/SKILL.md")), false, "Legacy mo-fe-seo must be graduated out of frontend");

  const expectedAgents = [
    "modules/architect/agents/mobrain-architect.md",
    "modules/design/agents/mobrain-art-director.md",
    "modules/frontend/agents/mobrain-frontend-eng.md",
    "modules/security/agents/mobrain-sec-auditor.md",
    "modules/qa/agents/mobrain-reviewer.md",
    "modules/seo/agents/mobrain-seo-strategist.md",
    "modules/marketing/agents/mobrain-growth-marketer.md",
  ];
  for (const rel of expectedAgents) {
    assert.ok(existsSync(path.join(REPO_ROOT, rel)), `Expected specialist agent ${rel} to exist`);
  }

  const vault = readFileSync(
    path.join(REPO_ROOT, "modules/design/skills/mo-design-system/references/taste-vault.md"),
    "utf8"
  );
  assert.match(vault, /0G\.\s+Material Flask/);

  const catalog = readFileSync(
    path.join(REPO_ROOT, "modules/design/skills/mo-design-signature/references/signature-primitives-catalog.md"),
    "utf8"
  );
  assert.match(catalog, /TopographicMistCanvas/);
  assert.match(catalog, /RotatingWireframeCanvas/);

  const harness = readFileSync(
    path.join(REPO_ROOT, "core/skills/mo-brain/references/team-harness-protocol.md"),
    "utf8"
  );
  assert.match(harness, /DONE WHEN/);
  assert.match(harness, /single-threaded/i);

  const evalPlaybook = readFileSync(
    path.join(REPO_ROOT, "modules/qa/skills/mo-eval/references/eval-and-grading-playbook.md"),
    "utf8"
  );
  assert.match(evalPlaybook, /6–0/);
  assert.match(evalPlaybook, /8–1/);
  assert.match(evalPlaybook, /10–2/);
});

test("24. CLI & sync --divisions filtering installs only Core + target division departments cleanly", () => {
  const tmpRoot = mkdtempSync(path.join(os.tmpdir(), "mobrain-div-"));
  try {
    const syncAgyDir = path.join(tmpRoot, "sync-agy");
    const syncRes = runNode("scripts/sync.mjs", ["--target", "antigravity", "--divisions", "growth", "--dest", syncAgyDir]);
    assert.equal(syncRes.status, 0, syncRes.stderr);
    assert.ok(existsSync(path.join(syncAgyDir, "mobrain-core", "plugin.json")));
    assert.ok(existsSync(path.join(syncAgyDir, "mobrain-seo", "skills", "mo-seo-tech", "SKILL.md")));
    assert.ok(existsSync(path.join(syncAgyDir, "mobrain-seo", "skills", "mo-seo-content", "SKILL.md")));
    assert.ok(existsSync(path.join(syncAgyDir, "mobrain-marketing", "skills", "mo-mkt-copy", "SKILL.md")));
    assert.ok(existsSync(path.join(syncAgyDir, "mobrain-marketing", "skills", "mo-mkt-cro", "SKILL.md")));
    assert.equal(existsSync(path.join(syncAgyDir, "mobrain-frontend")), false, "frontend belongs to engineering, not growth");
    assert.equal(existsSync(path.join(syncAgyDir, "mobrain-design")), false, "design belongs to design, not growth");

    const cliProjDir = path.join(tmpRoot, "cli-growth-proj");
    mkdirSyncSafe(cliProjDir, { recursive: true });
    const cliRes = runNode("bin/mobrain.mjs", ["install", "--divisions", "growth", "--dest", cliProjDir]);
    assert.equal(cliRes.status, 0, cliRes.stderr);
    assert.ok(existsSync(path.join(cliProjDir, ".agents", "skills", "mo-brain", "SKILL.md")));
    assert.ok(existsSync(path.join(cliProjDir, ".agents", "skills", "mo-seo-content", "SKILL.md")));
    assert.ok(existsSync(path.join(cliProjDir, ".agents", "skills", "mo-mkt-cro", "SKILL.md")));
    assert.ok(existsSync(path.join(cliProjDir, ".agents", "agents", "mobrain-seo-strategist.md")));
    assert.ok(existsSync(path.join(cliProjDir, ".agents", "agents", "mobrain-growth-marketer.md")));
    assert.equal(existsSync(path.join(cliProjDir, ".agents", "skills", "mo-fe-ia-nav")), false);
  } finally {
    rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test("25. F13, F14, and F15 Floor rules catch unprotected mutating API routes, open redirects, and unguarded DAL modules", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-sec-floor-"));
  try {
    mkdirSyncSafe(path.join(tmpDir, "app", "api", "invoices"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "app", "login"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "dal"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "public", "images"), { recursive: true });

    writeFileSync(path.join(tmpDir, "public", "images", "hero.webp"), "stub");
    writeFileSync(path.join(tmpDir, "app", "robots.ts"), "export default function robots() { return { rules: [] }; }\n");
    writeFileSync(path.join(tmpDir, "app", "sitemap.ts"), "export default function sitemap() { return []; }\n");
    writeFileSync(
      path.join(tmpDir, "app", "layout.tsx"),
      `import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
const display = Cormorant_Garamond({ subsets: ["latin"], weight: "500" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], weight: "400" });
export const metadata: Metadata = { title: "Fixture" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={\`\${display.className} \${body.className}\`}><body>{children}</body></html>;
}
`
    );

    // 1. Mutating API route without auth or Zod (F13)
    writeFileSync(
      path.join(tmpDir, "app", "api", "invoices", "route.ts"),
      `import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const body = await req.json();
  return NextResponse.json({ created: body });
}
export async function DELETE(req: Request) {
  return NextResponse.json({ deleted: true });
}
`
    );

    // 2. Unvalidated searchParams open redirect (F14)
    writeFileSync(
      path.join(tmpDir, "app", "login", "page.tsx"),
      `import { redirect } from "next/navigation";
export default function LoginRedirect(url: URL) {
  const nextUrl = url.searchParams.get("next") ?? "/dashboard";
  redirect(nextUrl);
}
`
    );

    // 3. DAL touching DB without `import "server-only"` (F15)
    writeFileSync(
      path.join(tmpDir, "dal", "users.ts"),
      `import { db } from "@/db";
export async function listUsers() {
  return db.query.users.findMany();
}
`
    );

    const failRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(failRes.status, 2, `Expected exit 2 for Floor violations, got ${failRes.status}:\n${failRes.stdout}`);
    const failIds = new Set(JSON.parse(failRes.stdout).findings.map((f) => f.id));
    assert.ok(failIds.has("F13-UNPROTECTED-API-ROUTE"), "Expected F13-UNPROTECTED-API-ROUTE");
    assert.ok(failIds.has("F14-OPEN-REDIRECT"), "Expected F14-OPEN-REDIRECT");
    assert.ok(failIds.has("F15-DAL-MISSING-SERVER-ONLY"), "Expected F15-DAL-MISSING-SERVER-ONLY");

    // Fixed counterparts must pass cleanly
    writeFileSync(
      path.join(tmpDir, "app", "api", "invoices", "route.ts"),
      `import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSession } from "@/lib/auth";
const createSchema = z.object({ amount: z.number().positive() });
export async function POST(req: Request) {
  await requireSession();
  const parsed = createSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid" }, { status: 400 });
  return NextResponse.json({ created: parsed.data });
}
`
    );
    writeFileSync(
      path.join(tmpDir, "app", "login", "page.tsx"),
      `import { redirect } from "next/navigation";
import { isSafeRelativePath } from "@/lib/security";
export default function LoginRedirect(url: URL) {
  const candidate = url.searchParams.get("next");
  redirect(candidate && isSafeRelativePath(candidate) ? candidate : "/dashboard");
}
`
    );
    writeFileSync(
      path.join(tmpDir, "dal", "users.ts"),
      `import "server-only";
import { db } from "@/db";
export async function getUserPublic(id: string) {
  return db.select({ id: users.id, role: users.role }).from(users);
}
`
    );

    const passRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(passRes.status, 0, `Expected exit 0 after F13-F15 fixes, got ${passRes.status}:\n${passRes.stdout}`);
    const passReport = JSON.parse(passRes.stdout);
    assert.equal(passReport.counts.floor, 0);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("26. Arabic R05 cliches, R23 admin/PII analytics leaks, and R24 wide user SELECT are caught and pass when fixed", () => {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "mobrain-r23-r24-ar-"));
  try {
    mkdirSyncSafe(path.join(tmpDir, "app", "(admin)", "admin"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "app", "(site)"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "components", "site"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "dal"), { recursive: true });
    mkdirSyncSafe(path.join(tmpDir, "public", "images"), { recursive: true });

    writeFileSync(path.join(tmpDir, "public", "images", "hero.webp"), "stub");
    writeFileSync(path.join(tmpDir, "app", "robots.ts"), "export default function robots() { return { rules: [] }; }\n");
    writeFileSync(path.join(tmpDir, "app", "sitemap.ts"), "export default function sitemap() { return []; }\n");
    writeFileSync(
      path.join(tmpDir, "app", "layout.tsx"),
      `import type { Metadata } from "next";
import { Amiri, Cairo } from "next/font/google";
const display = Amiri({ subsets: ["arabic"], weight: "700" });
const body = Cairo({ subsets: ["arabic"], weight: "400" });
export const metadata: Metadata = { title: "سنان كلاود" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ar" dir="rtl" className={\`\${display.className} \${body.className}\`}><body>{children}</body></html>;
}
`
    );

    // 1. Arabic AI cliche (R05)
    writeFileSync(
      path.join(tmpDir, "components", "site", "HeroCopy.tsx"),
      `export function HeroCopy() {
  return <p>نرتقي بأعمالك نحو مستقبل رقمي مشرق وتجربة استثنائية لا مثيل لها.</p>;
}
`
    );

    // 2. Admin GA4 tracker + raw PII payload (R23)
    writeFileSync(
      path.join(tmpDir, "app", "(admin)", "admin", "layout.tsx"),
      `"use client";
import { GoogleAnalytics } from "@next/third-parties/google";
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  window.gtag?.("event", "lead_form_submit", { email: "ops@example.com" });
  return <><GoogleAnalytics gaId="G-TEST1234" />{children}</>;
}
`
    );

    // 3. Bare db.select().from(users) (R24)
    writeFileSync(
      path.join(tmpDir, "dal", "users.ts"),
      `import "server-only";
import { db } from "@/db";
import { users } from "@/db/schema";
export async function listAllUsers() {
  return db.select().from(users);
}
`
    );

    const failRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(failRes.status, 1, `Expected exit 1 (Reflex) for R05/R23/R24, got ${failRes.status}:\n${failRes.stdout}`);
    const failReport = JSON.parse(failRes.stdout);
    const failIds = new Set(failReport.findings.map((f) => f.id));
    assert.ok(failIds.has("R05-GENERIC-AI-COPY"), "Expected Arabic R05-GENERIC-AI-COPY");
    assert.ok(failIds.has("R23-ANALYTICS-ADMIN-OR-PII"), "Expected R23-ANALYTICS-ADMIN-OR-PII");
    assert.ok(failIds.has("R24-DAL-WIDE-USER-SELECT"), "Expected R24-DAL-WIDE-USER-SELECT");
    assert.ok(failReport.findings.filter((f) => f.id === "R23-ANALYTICS-ADMIN-OR-PII").length >= 2, "Expected both /admin tracker and PII payload R23 findings");

    // Clean fixes must pass --strict with exit 0
    writeFileSync(
      path.join(tmpDir, "components", "site", "HeroCopy.tsx"),
      `export function HeroCopy() {
  return <p>فوترة إلكترونية مربوطة مع فاتورة زاتكا وإقرارات الضريبة خلال ٣ دقائق.</p>;
}
`
    );
    writeFileSync(
      path.join(tmpDir, "app", "(admin)", "admin", "layout.tsx"),
      `export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen">{children}</div>;
}
`
    );
    writeFileSync(
      path.join(tmpDir, "components", "site", "AnalyticsTracker.tsx"),
      `"use client";
export function trackLeadSubmit() {
  window.gtag?.("event", "lead_form_submit", { plan_tier: "growth" });
}
`
    );
    writeFileSync(
      path.join(tmpDir, "dal", "users.ts"),
      `import "server-only";
import { db } from "@/db";
import { users } from "@/db/schema";
export async function listUserDirectory() {
  return db.select({ id: users.id, role: users.role }).from(users);
}
`
    );

    const passRes = runNode("scripts/mobrain-lint.mjs", [tmpDir, "--strict", "--json"]);
    assert.equal(passRes.status, 0, `Expected exit 0 after R05/R23/R24 fixes, got ${passRes.status}:\n${passRes.stdout}`);
    const passReport = JSON.parse(passRes.stdout);
    assert.equal(passReport.counts.reflex, 0);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("27. research-install-gate.mjs blocks shell-wrapped bypasses and allows researched wrappers", () => {
  const hook = "core/hooks/scripts/research-install-gate.mjs";
  const cases = [
    { cmd: "corepack pnpm add axios", expected: "deny", mustMatch: /Discouraged/ },
    { cmd: "npx yarn add moment", expected: "deny", mustMatch: /Discouraged/ },
    { cmd: "sudo bun add unknown-cli", expected: "deny", mustMatch: /mo-research-pkg.*MOBRAIN_RESEARCHED=1/ },
    { cmd: "env MOBRAIN_RESEARCHED=1 pnpm add unknown-cli", expected: "allow" },
  ];

  for (const tc of cases) {
    const agyRes = runNode(hook, [], { toolCall: { name: "run_command", args: { CommandLine: tc.cmd } } });
    assert.equal(agyRes.status, 0, `Antigravity hook crashed for '${tc.cmd}': ${agyRes.stderr}`);
    const agyOut = JSON.parse(agyRes.stdout);
    assert.equal(agyOut.decision, tc.expected, `Command '${tc.cmd}' expected ${tc.expected}, got ${agyRes.stdout}`);
    if (tc.mustMatch) {
      assert.match(agyOut.reason, tc.mustMatch);
    }

    const claudeRes = runNode(hook, [], {
      hook_event_name: "PreToolUse",
      tool_name: "Bash",
      tool_input: { command: tc.cmd },
    });
    assert.equal(claudeRes.status, 0, `Claude hook crashed for '${tc.cmd}': ${claudeRes.stderr}`);
    const claudeOut = JSON.parse(claudeRes.stdout);
    if (tc.expected === "allow") {
      assert.deepEqual(claudeOut, {}, `Claude allow expected {}, got ${claudeRes.stdout}`);
    } else {
      assert.equal(claudeOut.hookSpecificOutput?.permissionDecision, "deny");
      if (tc.mustMatch) {
        assert.match(claudeOut.hookSpecificOutput?.permissionDecisionReason, tc.mustMatch);
      }
    }
  }
});
