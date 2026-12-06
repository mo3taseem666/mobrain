#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const SKIP_DIRS = new Set([
  "node_modules",
  ".next",
  "dist",
  ".git",
  "coverage",
  ".turbo",
  ".vercel",
]);

const CODE_EXTENSIONS = new Set([".tsx", ".jsx", ".ts", ".js", ".css"]);

function parseArgs(argv) {
  const opts = { target: ".", strict: false, json: false, mode: "all" };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--strict") opts.strict = true;
    else if (arg === "--json") opts.json = true;
    else if (arg === "--mode" && argv[i + 1]) opts.mode = argv[++i];
    else if (arg.startsWith("--mode=")) opts.mode = arg.split("=")[1];
    else if (!arg.startsWith("-")) opts.target = arg;
  }
  return opts;
}

function walkFiles(rootDir) {
  const results = [];
  function visit(current) {
    let entries;
    try {
      entries = readdirSync(current, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (SKIP_DIRS.has(entry.name)) continue;
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        visit(full);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name);
        if (!CODE_EXTENSIONS.has(ext)) continue;
        if (
          entry.name.endsWith(".d.ts") ||
          entry.name.includes(".test.") ||
          entry.name.includes(".spec.")
        ) {
          continue;
        }
        results.push(full);
      }
    }
  }
  if (existsSync(rootDir)) {
    if (statSync(rootDir).isFile()) return [rootDir];
    visit(rootDir);
  }
  return results.sort();
}

function extractIgnores(rawContent) {
  const ignores = new Map();
  const lines = rawContent.split("\n");
  const re = /mobrain-ignore:\s*([A-Z]\d{2}(?:-[A-Z0-9-]+)?)/g;
  lines.forEach((line, idx) => {
    const lineNum = idx + 1;
    let m;
    while ((m = re.exec(line)) !== null) {
      const ruleCode = m[1];
      const prefix = ruleCode.slice(0, 3);
      for (const targetLine of [lineNum, lineNum + 1]) {
        if (!ignores.has(targetLine)) ignores.set(targetLine, new Set());
        ignores.get(targetLine).add(ruleCode);
        ignores.get(targetLine).add(prefix);
      }
    }
  });
  return ignores;
}

// Strip comments while preserving exact line count and string literals (URLs stay safe).
function stripCommentsPreservingLines(src) {
  let out = "";
  let i = 0;
  let quote = null;
  let escaped = false;

  while (i < src.length) {
    const ch = src[i];
    const next = src[i + 1];

    if (quote) {
      out += ch;
      if (escaped) {
        escaped = false;
      } else if (ch === "\\" && quote !== "`") {
        escaped = true;
      } else if (ch === "\\" && quote === "`") {
        escaped = true;
      } else if (ch === quote) {
        quote = null;
      }
      i++;
      continue;
    }

    if (ch === "'" || ch === '"' || ch === "`") {
      quote = ch;
      out += ch;
      i++;
      continue;
    }

    // JSX comment {/* ... */}
    if (src.slice(i, i + 3) === "{/*") {
      const end = src.indexOf("*/}", i + 3);
      const stop = end === -1 ? src.length : end + 3;
      const chunk = src.slice(i, stop);
      out += chunk.replace(/[^\n]/g, " ");
      i = stop;
      continue;
    }

    // Block comment /* ... */
    if (ch === "/" && next === "*") {
      const end = src.indexOf("*/", i + 2);
      const stop = end === -1 ? src.length : end + 2;
      const chunk = src.slice(i, stop);
      out += chunk.replace(/[^\n]/g, " ");
      i = stop;
      continue;
    }

    // Line comment // ...
    if (ch === "/" && next === "/") {
      const end = src.indexOf("\n", i + 2);
      const stop = end === -1 ? src.length : end;
      out += " ".repeat(stop - i);
      i = stop;
      continue;
    }

    out += ch;
    i++;
  }
  return out;
}

function isAdminPath(relPath) {
  const norm = relPath.replace(/\\/g, "/");
  return (
    /(^|\/)(\(admin\)|admin)(\/|$)/.test(norm) ||
    norm.includes("components/admin/")
  );
}

function isUiPrimitivePath(relPath) {
  const norm = relPath.replace(/\\/g, "/");
  return /(^|\/)components\/ui\//.test(norm);
}

function isJsxFile(filePath) {
  return filePath.endsWith(".tsx") || filePath.endsWith(".jsx");
}

function isScriptFile(filePath) {
  const ext = path.extname(filePath);
  return ext === ".tsx" || ext === ".jsx" || ext === ".ts" || ext === ".js";
}

function lineNumberAt(text, index) {
  let line = 1;
  for (let i = 0; i < index && i < text.length; i++) {
    if (text[i] === "\n") line++;
  }
  return line;
}

function pushFinding(findings, ignores, finding) {
  const canIgnore = finding.tier !== "floor";
  if (canIgnore && ignores) {
    const lineSet = ignores.get(finding.line);
    const shortId = finding.id.slice(0, 3);
    if (lineSet && (lineSet.has(finding.id) || lineSet.has(shortId))) {
      return;
    }
  }
  findings.push(finding);
}

function scanRegexPerLine(lines, regex, buildFinding, findings, ignores) {
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    regex.lastIndex = 0;
    const match = regex.exec(line);
    if (match) {
      pushFinding(findings, ignores, buildFinding(i + 1, match));
    }
  }
}

const INTERACTIVE_HOVER_TAGS = new Set(["button", "a", "Link"]);

function extractJsxOpeningTags(code, tagNamesSet) {
  const tags = [];
  const nameRe = /<([A-Za-z][A-Za-z0-9_]*)(?=[\s/>])/g;
  let m;
  while ((m = nameRe.exec(code)) !== null) {
    const tagName = m[1];
    if (!tagNamesSet.has(tagName)) continue;

    let i = m.index + 1 + tagName.length;
    const stack = [];
    let closedAt = -1;
    const limit = Math.min(code.length, m.index + 4000);

    while (i < limit) {
      const ch = code[i];
      const top = stack[stack.length - 1];

      if (top === '"' || top === "'") {
        if (ch === "\\") {
          i += 2;
          continue;
        }
        if (ch === top) stack.pop();
        i++;
        continue;
      }

      if (top === "`") {
        if (ch === "\\") {
          i += 2;
          continue;
        }
        if (ch === "$" && code[i + 1] === "{") {
          stack.push("BRACE");
          i += 2;
          continue;
        }
        if (ch === "`") stack.pop();
        i++;
        continue;
      }

      if (top === "BRACE") {
        if (ch === '"') stack.push('"');
        else if (ch === "'") stack.push("'");
        else if (ch === "`") stack.push("`");
        else if (ch === "{") stack.push("BRACE");
        else if (ch === "}") stack.pop();
        i++;
        continue;
      }

      if (ch === '"') stack.push('"');
      else if (ch === "'") stack.push("'");
      else if (ch === "{") stack.push("BRACE");
      else if (ch === ">") {
        closedAt = i;
        break;
      }
      i++;
    }

    if (closedAt !== -1) {
      tags.push({
        tagName,
        index: m.index,
        rawTag: code.slice(m.index, closedAt + 1),
      });
    }
  }
  return tags;
}

function lintFile(filePath, rootDir, mode) {
  const relPath = path.relative(rootDir, filePath).replace(/\\/g, "/") || path.basename(filePath);
  const adminFile = isAdminPath(relPath);
  const uiPrimitive = isUiPrimitivePath(relPath);
  if (mode === "site" && adminFile) return [];
  if (mode === "dashboard" && !adminFile) return [];

  const raw = readFileSync(filePath, "utf8");
  const ignores = extractIgnores(raw);
  const code = stripCommentsPreservingLines(raw);
  const lines = code.split("\n");
  const findings = [];
  const jsx = isJsxFile(filePath);
  const script = isScriptFile(filePath);

  if (jsx) {
    // F01: Unicode UI Emojis (exclude copyright/registered/trademark)
    scanRegexPerLine(
      lines,
      /(?![\u00A9\u00AE\u2122])\p{Extended_Pictographic}/u,
      (line, m) => ({
        id: "F01-NO-UI-EMOJI",
        tier: "floor",
        file: relPath,
        line,
        message: `Unicode emoji '${m[0]}' in UI code; replace with @phosphor-icons/react.`,
      }),
      findings,
      ignores
    );

    // F06: Multiple <h1> tags in one JSX file
    const h1Matches = [...code.matchAll(/<h1(?=[\s>])/g)];
    if (h1Matches.length > 1) {
      pushFinding(findings, ignores, {
        id: "F06-SINGLE-H1",
        tier: "floor",
        file: relPath,
        line: lineNumberAt(code, h1Matches[1].index),
        message: `Multiple <h1> tags (${h1Matches.length}) found in one file; keep strictly one <h1> per page.`,
      });
    }
  }

  if (script) {
    // F02: Native browser alert/confirm/prompt
    scanRegexPerLine(
      lines,
      /(?<![.\w$]|function\s)(?:window\.)?(?:alert|confirm|prompt)\s*\(/,
      (line, m) => ({
        id: "F02-NO-BROWSER-DIALOG",
        tier: "floor",
        file: relPath,
        line,
        message: `Browser native dialog '${m[0].trim()}' blocked; use Sonner toast or shadcn AlertDialog.`,
      }),
      findings,
      ignores
    );

    // F03: Cliché AI icons
    scanRegexPerLine(
      lines,
      /\b(?:Sparkles|Wand2|WandSparkles)\b/,
      (line, m) => ({
        id: "F03-NO-CLICHE-SPARKLES",
        tier: "floor",
        file: relPath,
        line,
        message: `Cliché AI icon '${m[0]}' detected; pick domain-specific Phosphor icons.`,
      }),
      findings,
      ignores
    );

    // F04: Icon library drift (lucide-react)
    scanRegexPerLine(
      lines,
      /(?:from\s+["']lucide-react["']|require\(["']lucide-react["']\))/,
      (line) => ({
        id: "F04-ICON-LIBRARY-DRIFT",
        tier: "floor",
        file: relPath,
        line,
        message: "Avoid lucide-react; standardize on @phosphor-icons/react.",
      }),
      findings,
      ignores
    );
  }

  // R01: Tracked uppercase eyebrow pills
  scanRegexPerLine(
    lines,
    /(?=.*\buppercase\b)(?=.*\b(?:tracking-widest|tracking-\[0\.[1-3]\d*(?:em|rem)\])\b)(?=.*\brounded-full\b)/,
    (line) => ({
      id: "R01-EYEBROW-PILL",
      tier: "reflex",
      file: relPath,
      line,
      message: "Tracked uppercase rounded-full eyebrow pill detected; avoid cliché template chrome.",
    }),
    findings,
    ignores
  );

  // R02: Purple/indigo to blue gradients
  scanRegexPerLine(
    lines,
    /\bfrom-(?:indigo|purple|violet)-\d{2,3}\b[^"'`\n]*\bto-(?:blue|cyan|pink|purple)-\d{2,3}\b|linear-gradient\([^)]*#(8b5cf6|7c3aed|6d28d9)[^)]*#(3b82f6|2563eb)/i,
    (line) => ({
      id: "R02-PURPLE-BLUE-GRADIENT",
      tier: "reflex",
      file: relPath,
      line,
      message: "Default AI purple/indigo-to-blue gradient detected; pick an intentional DESIGN.md palette.",
    }),
    findings,
    ignores
  );

  // R03: bg-clip-text gradient headline text
  scanRegexPerLine(
    lines,
    /(?=.*\bbg-clip-text\b)(?=.*\btext-transparent\b)|background-clip:\s*text/i,
    (line) => ({
      id: "R03-GRADIENT-TEXT-HEADING",
      tier: "reflex",
      file: relPath,
      line,
      message: "Gradient-clipped transparent text detected; prefer crisp high-contrast ink.",
    }),
    findings,
    ignores
  );

  if (jsx) {
    // R04: Second-order decorative 01 / 02 / 03 steps
    const has01 = /(?:>|\s|["'])01(?:<|\s|["'])/.test(code);
    const has02 = /(?:>|\s|["'])02(?:<|\s|["'])/.test(code);
    const has03 = /(?:>|\s|["'])03(?:<|\s|["'])/.test(code);
    if (has01 && has02 && has03) {
      const m = /(?:>|\s|["'])01(?:<|\s|["'])/.exec(code);
      pushFinding(findings, ignores, {
        id: "R04-SECOND-ORDER-SLOP",
        tier: "reflex",
        file: relPath,
        line: m ? lineNumberAt(code, m.index) : 1,
        message: "Decorative 01 / 02 / 03 numbering cluster detected (second-order AI slop).",
      });
    }

    // R05: Generic AI copy tropes (English & Arabic clichés)
    scanRegexPerLine(
      lines,
      /\b(?:elevate your|seamless experience|supercharge your|revolutionize your|trusted by 10,000\+|all-in-one platform for modern teams)\b|نرتقي بأعمالك|نحو مستقبل (?:رقمي )?مشرق|تجربة استثنائية لا مثيل لها|قم بفتح الإمكانيات|حلول مبتكرة بلا حدود/i,
      (line, m) => ({
        id: "R05-GENERIC-AI-COPY",
        tier: "reflex",
        file: relPath,
        line,
        message: `Generic AI marketing copy '${m[0]}' detected; write concrete, culturally native product copy.`,
      }),
      findings,
      ignores
    );

    // R06: RTL physical Tailwind directional classes (skip vendor shadcn components/ui/*)
    if (!uiPrimitive) {
      scanRegexPerLine(
        lines,
        /(?<![-\w])(?:(?:ml|mr|pl|pr|rounded-l|rounded-r|border-l|border-r)-(?:\d+(?:\/\d+)?|px|auto|full|\[\S+?\])|(?:left|right)-(?!1\/2(?![-\w/])|\[50%\])(?:\d+(?:\/\d+)?|px|auto|full|\[\S+?\])|text-(?:left|right))(?![-\w/])/,
        (line, m) => ({
          id: "R06-RTL-PHYSICAL-CLASSES",
          tier: "reflex",
          file: relPath,
          line,
          message: `Physical directional class '${m[0]}' breaks RTL; use logical ms-/me-/ps-/pe-/start-/end-/text-start/text-end.`,
        }),
        findings,
        ignores
      );
    }

    // R07 & R08: Dashboard UX checks
    const baseName = path.basename(relPath);
    if (
      adminFile &&
      (baseName === "page.tsx" || baseName === "page.jsx") &&
      !/\/(edit|new|settings|seo|login)\//.test(`/${relPath}`) &&
      !relPath.endsWith("settings/page.tsx") &&
      !relPath.endsWith("seo/page.tsx")
    ) {
      const hasForm = /<form(?=[\s>])/.test(code);
      const usesModal = /\b(?:Dialog|DialogContent|Sheet|SheetContent)\b/.test(code);
      if (hasForm && !usesModal) {
        const m = /<form(?=[\s>])/.exec(code);
        pushFinding(findings, ignores, {
          id: "R07-DASHBOARD-INLINE-FORM",
          tier: "reflex",
          file: relPath,
          line: m ? lineNumberAt(code, m.index) : 1,
          message: "Inline <form> inside Admin page without Dialog/Sheet; move CRUD forms into Modal/Sheet.",
        });
      }
    }

    if (adminFile && !relPath.includes("components/ui/table")) {
      const hasRawTable = /<table(?=[\s>])/.test(code);
      const usesTanStack = /@tanstack\/react-table|\bDataTable\b|\buseReactTable\b/.test(code);
      if (hasRawTable && !usesTanStack) {
        const m = /<table(?=[\s>])/.exec(code);
        pushFinding(findings, ignores, {
          id: "R08-DASHBOARD-RAW-TABLE",
          tier: "reflex",
          file: relPath,
          line: m ? lineNumberAt(code, m.index) : 1,
          message: "Raw <table> in Admin route; use reusable TanStack DataTable + nuqs pagination.",
        });
      }
    }

    // R09: Untouched starter / default fonts in public Next.js layout
    if (/(?:^|\/)layout\.(?:tsx|jsx)$/.test(relPath) && !adminFile) {
      const fontImportMatch = /import\s*\{([^}]*)\}\s*from\s*["']next\/font\/google["']/.exec(code);
      const hasLocalFont = /next\/font\/local/.test(code);
      if (fontImportMatch) {
        const importedFonts = (fontImportMatch[1] || "")
          .split(",")
          .map((s) => s.replace(/\bas\b.*$/, "").trim())
          .filter(Boolean);
        const nonMono = importedFonts.filter((f) => !MONO_FONTS.has(f));
        const allStarter =
          importedFonts.length > 0 &&
          (nonMono.length === 0 || nonMono.every((f) => DEFAULT_STARTER_FONTS.has(f)));
        if (allStarter && !hasLocalFont) {
          pushFinding(findings, ignores, {
            id: "R09-UNTOUCHED-INTER-FONT",
            tier: "reflex",
            file: relPath,
            line: lineNumberAt(code, fontImportMatch.index),
            message: `Default starter font (${importedFonts.join(", ")}) used in layout; ban Geist/Inter/Roboto/Open_Sans and pair bespoke Display + Body AR/EN fonts.`,
          });
        }
      }
    }

    // Finish P01: Raw <img> instead of next/image
    scanRegexPerLine(
      lines,
      /<img(?=[\s>])/,
      (line) => ({
        id: "P01-RAW-IMG-TAG",
        tier: "finish",
        file: relPath,
        line,
        message: "Raw <img> element detected; prefer next/image for LCP & optimization.",
      }),
      findings,
      ignores
    );

    // Finish P02: <img or <Image missing alt attribute (handles single and multiline JSX tags)
    const imgTagRe = /<(?:img|Image)(?=[\s>])(?:[^>"'{}]|"[^"]*"|'[^']*'|\{[^}]*\})*?>/g;
    let imgMatch;
    while ((imgMatch = imgTagRe.exec(code)) !== null) {
      if (!/\balt\s*=/.test(imgMatch[0])) {
        pushFinding(findings, ignores, {
          id: "P02-MISSING-ALT",
          tier: "finish",
          file: relPath,
          line: lineNumberAt(code, imgMatch.index),
          message: "Image tag missing explicit alt attribute.",
        });
      }
    }

    // Finish P03: Bounce/pulse animation without reduced-motion guard
    if (!uiPrimitive && /\banimate-(?:bounce|pulse)\b/.test(code) && !/motion-reduce:/.test(code)) {
      const m = /\banimate-(?:bounce|pulse)\b/.exec(code);
      pushFinding(findings, ignores, {
        id: "P03-MISSING-REDUCED-MOTION",
        tier: "finish",
        file: relPath,
        line: m ? lineNumberAt(code, m.index) : 1,
        message: "Animation class without motion-reduce: guard.",
      });
    }

    // Finish P10: Interactive buttons/links must use crisp 200ms–250ms hover transitions (never 0ms snap or >=500ms sluggish hover)
    if (!uiPrimitive) {
      const interactiveTags = extractJsxOpeningTags(code, INTERACTIVE_HOVER_TAGS);
      const visualHoverRe = /\bhover:(?:bg-|text-|border-|opacity-|scale-|-?translate-|shadow-|ring-)/;
      const transitionRe = /(?<![-\w])transition(?!-none\b)(?:-[\w\[\],-]+)?(?![-\w])/;
      const slowDurationRe = /(?<![-\w])duration-(?:500|700|1000|\[\s*(?:[5-9]\d{2}|\d{4,})ms\s*\])(?![-\w])/;

      for (const tag of interactiveTags) {
        if (!/\bhover:/.test(tag.rawTag)) continue;
        if (visualHoverRe.test(tag.rawTag) && !transitionRe.test(tag.rawTag)) {
          pushFinding(findings, ignores, {
            id: "P10-HOVER-TRANSITION-HYGIENE",
            tier: "finish",
            file: relPath,
            line: lineNumberAt(code, tag.index),
            message: `Interactive <${tag.tagName}> has hover state without transition (snaps abruptly in 0ms); add transition-colors or transition-transform with duration-200 ease-out.`,
          });
        } else if (slowDurationRe.test(tag.rawTag)) {
          pushFinding(findings, ignores, {
            id: "P10-HOVER-TRANSITION-HYGIENE",
            tier: "finish",
            file: relPath,
            line: lineNumberAt(code, tag.index),
            message: `Interactive <${tag.tagName}> hover transition is sluggish (>=500ms); keep hover feedback crisp at 200ms–250ms (duration-200 ease-out).`,
          });
        }
      }

      // Finish P11: Persistent clipPath: inset(0...) after scroll/hover reveals slices serif/Arabic descenders & shaves rounded borders
      const persistentClipRe =
        /clipPath\s*:\s*["'`]inset\(\s*0(?:%|px)?(?:\s+0(?:%|px)?){0,3}\s*\)["'`]/g;
      const hasClipResetToNone = /clipPath\s*:\s*["'`]none["'`]/.test(code);
      if (!hasClipResetToNone) {
        let clipMatch;
        while ((clipMatch = persistentClipRe.exec(code)) !== null) {
          pushFinding(findings, ignores, {
            id: "P11-PERSISTENT-CLIPPATH-CROP",
            tier: "finish",
            file: relPath,
            line: lineNumberAt(code, clipMatch.index),
            message:
              "Persistent clipPath: inset(0%) slices tall serif/Arabic descenders and shaves rounded card borders/shadows; animate opacity + y instead or reset clipPath to 'none' on completion.",
          });
        }
      }
    }

    // Floor F10: dangerouslySetInnerHTML without DOMPurify or XSS-safe JSON-LD escaping
    if (/\bdangerouslySetInnerHTML\b/.test(code)) {
      const m = /\bdangerouslySetInnerHTML\b/.exec(code);
      const isJsonLdSafe =
        /application\/ld\+json/.test(code) &&
        (/\\u003c/.test(code) || /replace\(\s*\/</.test(code));
      const isSanitized = /\b(?:DOMPurify|sanitizeHtml|sanitize)\b/.test(code);
      if (!isJsonLdSafe && !isSanitized) {
        pushFinding(findings, ignores, {
          id: "F10-UNSAFE-DANGEROUS-HTML",
          tier: "floor",
          file: relPath,
          line: m ? lineNumberAt(code, m.index) : 1,
          message: "Unsanitized dangerouslySetInnerHTML detected; sanitize with isomorphic-dompurify or escape JSON-LD (< -> \\u003c).",
        });
      }
    }

    // Reflex R13: transition-all forces browser to watch every CSS property
    if (!uiPrimitive) {
      scanRegexPerLine(
        lines,
        /\btransition-all\b/,
        (line) => ({
          id: "R13-TRANSITION-ALL-SLOP",
          tier: "reflex",
          file: relPath,
          line,
          message: "Avoid transition-all; specify transition-transform, transition-colors, or transition-opacity.",
        }),
        findings,
        ignores
      );
    }

    // Reflex R16: Public Next.js page marked "use client"
    if (
      !adminFile &&
      /(?:^|\/)(?:src\/)?app\/.*page\.(?:tsx|jsx)$/.test(relPath) &&
      /^\s*["']use client["']/.test(code)
    ) {
      pushFinding(findings, ignores, {
        id: "R16-CLIENT-PAGE-BLOAT",
        tier: "reflex",
        file: relPath,
        line: 1,
        message: "Public Next.js page uses 'use client'; keep page.tsx as a Server Component and isolate animations in small client islands.",
      });
    }
  }

  if (script) {
    // Floor F07: Hardcoded secret/token/private key
    scanRegexPerLine(
      lines,
      /(?:ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}|sk_live_[A-Za-z0-9]{16,}|AIza[0-9A-Za-z_-]{30,}|AKIA[0-9A-Z]{16}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)/,
      (line) => ({
        id: "F07-NO-HARDCODED-SECRETS",
        tier: "floor",
        file: relPath,
        line,
        message: "Hardcoded API key, token, or private key detected; move secrets to server-only env vars.",
      }),
      findings,
      ignores
    );

    // Floor F08: Secret exposed via NEXT_PUBLIC_ prefix
    scanRegexPerLine(
      lines,
      /\bNEXT_PUBLIC_[A-Z0-9_]*(?:SECRET|PRIVATE|PASSWORD|PASSWD|TOKEN|DATABASE_URL|API_KEY|SERVICE_ROLE)[A-Z0-9_]*\b/,
      (line, m) => ({
        id: "F08-NO-PUBLIC-ENV-SECRETS",
        tier: "floor",
        file: relPath,
        line,
        message: `Server secret '${m[0]}' exposed via NEXT_PUBLIC_ prefix; keep secrets strictly server-only.`,
      }),
      findings,
      ignores
    );

    // Floor F09: eval / new Function / innerHTML assignment
    scanRegexPerLine(
      lines,
      /(?<![.\w$])eval\s*\(|\bnew\s+Function\s*\(|\.\s*innerHTML\s*=/,
      (line, m) => ({
        id: "F09-NO-UNSAFE-EVAL",
        tier: "floor",
        file: relPath,
        line,
        message: `Unsafe code/DOM execution '${m[0].trim()}' blocked.`,
      }),
      findings,
      ignores
    );

    // Floor F11: Raw SQL template interpolation
    const rawSqlRe = /(?:sql\.raw|\.(?:execute|query))\s*\(\s*`[^`]*\$\{/g;
    let sqlMatch;
    while ((sqlMatch = rawSqlRe.exec(code)) !== null) {
      pushFinding(findings, ignores, {
        id: "F11-RAW-SQL-INTERPOLATION",
        tier: "floor",
        file: relPath,
        line: lineNumberAt(code, sqlMatch.index),
        message: "Raw SQL string interpolation detected; use parameterized Drizzle queries instead.",
      });
    }

    // Floor F12: Server Action missing Auth/RBAC and/or Zod validation
    const serverDirective = /["']use server["']/.exec(code);
    if (serverDirective) {
      const hasZod = /\b(?:safeParse|parse|zod|z\.|validate)\b/.test(code);
      const isPublicAction = /mobrain-public-action:/.test(raw);
      const hasAuth =
        /\b(?:requireAdmin|requireSession|requireAuth|getSession|getCurrentSession|verifySession|runProtectedAction|createProtectedAction)\b|auth\.api\.getSession/.test(
          code
        );
      if (!hasZod || (!isPublicAction && !hasAuth)) {
        const missing = [
          !hasZod ? "Zod validation" : null,
          !isPublicAction && !hasAuth ? "server-side auth/RBAC guard" : null,
        ]
          .filter(Boolean)
          .join(" & ");
        pushFinding(findings, ignores, {
          id: "F12-SERVER-ACTION-NO-AUTH-OR-ZOD",
          tier: "floor",
          file: relPath,
          line: lineNumberAt(code, serverDirective.index),
          message: `Server Action file missing ${missing} (use '// mobrain-public-action: <reason>' only for genuinely public forms).`,
        });
      }
    }

    // Floor F13: Mutating Next.js API Route Handler missing Auth/RBAC and/or Zod validation
    if (/(?:^|\/)(?:src\/)?app\/api\/(?:.*\/)?route\.(?:ts|tsx|js|jsx)$/.test(relPath)) {
      const mutatingRouteMatch =
        /\bexport\s+(?:async\s+)?function\s+(?:POST|PUT|PATCH|DELETE)\b|\bexport\s+const\s+(?:POST|PUT|PATCH|DELETE)\s*=/.exec(
          code
        );
      if (mutatingRouteMatch) {
        const isPublicRoute = /mobrain-public-route:/.test(raw);
        const hasZod = /\b(?:safeParse|parse|zod|z\.|validate)\b/.test(code);
        const hasAuth =
          /\b(?:requireAdmin|requireSession|requireAuth|getSession|getCurrentSession|verifySession|authenticateRequest|verifyWebhookSignature)\b|auth\.api\.getSession/.test(
            code
          );
        if (!hasZod || (!isPublicRoute && !hasAuth)) {
          const missing = [
            !hasZod ? "Zod validation" : null,
            !isPublicRoute && !hasAuth ? "server-side auth/RBAC guard" : null,
          ]
            .filter(Boolean)
            .join(" & ");
          pushFinding(findings, ignores, {
            id: "F13-UNPROTECTED-API-ROUTE",
            tier: "floor",
            file: relPath,
            line: lineNumberAt(code, mutatingRouteMatch.index),
            message: `Mutating API Route Handler missing ${missing} (use '// mobrain-public-route: <reason>' with signature/Zod verification for intentional webhooks).`,
          });
        }
      }
    }

    // Floor F14: Unvalidated user-supplied Open Redirect
    const hasSafeRedirectGuard = /\bisSafeRelativePath\b/.test(code);
    const hasUnsafeRedirectSource =
      /(?:formData\.get|searchParams\.get|nextUrl\.searchParams)\s*\(\s*["'](?:next|callbackUrl|returnUrl|redirectTo|redirect|target)["']\s*\)/.test(
        code
      );
    const redirectCallMatch = /\b(?:NextResponse\.)?redirect\s*\(/.exec(code);
    if (redirectCallMatch && !hasSafeRedirectGuard) {
      const inlineSourceMatch =
        /\b(?:NextResponse\.)?redirect\s*\(\s*[^)]*(?:formData\.get|searchParams\.get|searchParams\[|nextUrl\.searchParams)/.exec(
          code
        );
      if (inlineSourceMatch || hasUnsafeRedirectSource) {
        pushFinding(findings, ignores, {
          id: "F14-OPEN-REDIRECT",
          tier: "floor",
          file: relPath,
          line: lineNumberAt(code, (inlineSourceMatch || redirectCallMatch).index),
          message:
            "Unvalidated user-supplied redirect target detected; validate with isSafeRelativePath() before calling redirect().",
        });
      }
    }

    // Floor F15: DAL file touching DB without `import "server-only"`
    if (/(?:^|\/)(?:src\/)?(?:lib\/)?dal\/.*\.(?:ts|js)$/.test(relPath)) {
      const touchesDb =
        /\bdb\s*\.\s*(?:select|insert|update|delete|query|execute)\b|\bdrizzle\b|\bfrom\s+["'][^"']*\/db(?:\/[^"']*)?["']/.test(
          code
        );
      if (touchesDb && !/import\s+["']server-only["']/.test(code)) {
        pushFinding(findings, ignores, {
          id: "F15-DAL-MISSING-SERVER-ONLY",
          tier: "floor",
          file: relPath,
          line: 1,
          message: "Database DAL module missing 'import \"server-only\";' guard on line 1.",
        });
      }
    }

    // Reflex R24: Over-broad db.select().from(users/accounts) risking credential/token leak
    const wideUserSelectRe = /\bdb\s*\.\s*select\s*\(\s*\)\s*\.\s*from\s*\(\s*(?:users|user|accounts)\b/g;
    let wuMatch;
    while ((wuMatch = wideUserSelectRe.exec(code)) !== null) {
      pushFinding(findings, ignores, {
        id: "R24-DAL-WIDE-USER-SELECT",
        tier: "reflex",
        file: relPath,
        line: lineNumberAt(code, wuMatch.index),
        message:
          "Bare db.select().from(users) exposes passwordHash/tokens; pass explicit column projection object .select({ id, name, email, role }).",
      });
    }

    // Reflex R23: Analytics trackers mounted inside /admin OR raw PII sent in analytics event payloads
    if (adminFile) {
      const adminTrackerRe = /(?:<\s*(?:GoogleAnalytics|GoogleTagManager)\b|\b(?:gtag|fbq|clarity)\s*(?:\?\.\s*)?\()/g;
      let atMatch;
      while ((atMatch = adminTrackerRe.exec(code)) !== null) {
        pushFinding(findings, ignores, {
          id: "R23-ANALYTICS-ADMIN-OR-PII",
          tier: "reflex",
          file: relPath,
          line: lineNumberAt(code, atMatch.index),
          message:
            "Analytics tracker detected inside /admin; load GA4/GTM/Pixel scripts exclusively on public (site)/ routes.",
        });
      }
    }
    const piiAnalyticsRe =
      /\b(?:gtag|fbq|trackEvent|analytics\.track)\s*(?:\?\.\s*)?\([\s\S]{0,220}?\{[^}]*\b(?:email|phone|mobile|password|ssn|streetAddress)\s*:/gi;
    let piiMatch;
    while ((piiMatch = piiAnalyticsRe.exec(code)) !== null) {
      pushFinding(findings, ignores, {
        id: "R23-ANALYTICS-ADMIN-OR-PII",
        tier: "reflex",
        file: relPath,
        line: lineNumberAt(code, piiMatch.index),
        message:
          "Raw PII key (email/phone/password/address) detected inside analytics event payload; pass anonymized enum attributes only.",
      });
    }

    // R11: Animating layout-thrashing properties (top/left/right/bottom/width/height) in Motion or GSAP
    const motionLayoutRe =
      /\b(?:initial|animate|exit)\s*=\s*\{\{(?:(?!\}\})[\s\S])*\b(?:top|left|right|bottom|width|height)\s*:/g;
    let mlMatch;
    while ((mlMatch = motionLayoutRe.exec(code)) !== null) {
      pushFinding(findings, ignores, {
        id: "R11-LAYOUT-THRASH-ANIMATION",
        tier: "reflex",
        file: relPath,
        line: lineNumberAt(code, mlMatch.index),
        message: "Animating layout properties (top/left/width/height); animate GPU-composited x/y/scale/clipPath instead.",
      });
    }

    const gsapLayoutRe =
      /\bgsap\.(?:to|from|fromTo)\s*\([\s\S]{0,180}?\{(?:(?!\})[\s\S])*\b(?:top|left|right|bottom|width|height)\s*:/g;
    let glMatch;
    while ((glMatch = gsapLayoutRe.exec(code)) !== null) {
      pushFinding(findings, ignores, {
        id: "R11-LAYOUT-THRASH-ANIMATION",
        tier: "reflex",
        file: relPath,
        line: lineNumberAt(code, glMatch.index),
        message: "GSAP animating layout properties (top/left/width/height); prefer x/y/scale/clipPath.",
      });
    }

    // Reflex R12: Animating expensive filter: blur(...) in Motion or GSAP
    const motionBlurRe =
      /\b(?:initial|animate|exit)\s*=\s*\{\{(?:(?!\}\})[\s\S])*filter\s*:\s*["'`][^"'`]*blur\(/g;
    let mbMatch;
    while ((mbMatch = motionBlurRe.exec(code)) !== null) {
      pushFinding(findings, ignores, {
        id: "R12-ANIMATE-BLUR-FILTER",
        tier: "reflex",
        file: relPath,
        line: lineNumberAt(code, mbMatch.index),
        message: "Animating filter: blur(...) triggers costly per-frame GPU passes; animate opacity/transform/clipPath instead.",
      });
    }

    const gsapBlurRe =
      /\bgsap\.(?:to|from|fromTo)\s*\([\s\S]{0,180}?\{(?:(?!\})[\s\S])*filter\s*:\s*["'`][^"'`]*blur\(/g;
    let gbMatch;
    while ((gbMatch = gsapBlurRe.exec(code)) !== null) {
      pushFinding(findings, ignores, {
        id: "R12-ANIMATE-BLUR-FILTER",
        tier: "reflex",
        file: relPath,
        line: lineNumberAt(code, gbMatch.index),
        message: "GSAP animating filter: blur(...); prefer opacity/transform/clipPath for 60fps.",
      });
    }

    // Reflex R14: requestAnimationFrame without cancelAnimationFrame or Lenis without destroy()
    const rafMatch = /\brequestAnimationFrame\s*\(/.exec(code);
    if (rafMatch && !/\bcancelAnimationFrame\b/.test(code)) {
      pushFinding(findings, ignores, {
        id: "R14-RAF-OR-LENIS-NO-CLEANUP",
        tier: "reflex",
        file: relPath,
        line: lineNumberAt(code, rafMatch.index),
        message: "requestAnimationFrame used without cancelAnimationFrame cleanup.",
      });
    }
    const lenisMatch = /\bnew\s+Lenis\s*\(/.exec(code);
    if (lenisMatch && !/\.destroy\s*\(/.test(code)) {
      pushFinding(findings, ignores, {
        id: "R14-RAF-OR-LENIS-NO-CLEANUP",
        tier: "reflex",
        file: relPath,
        line: lineNumberAt(code, lenisMatch.index),
        message: "new Lenis() instantiated without lenis.destroy() cleanup.",
      });
    }

    // Reflex R15: React setState directly inside high-frequency pointermove/mousemove listener
    const highFreqStateRe =
      /addEventListener\s*\(\s*["'](?:mousemove|pointermove)["']\s*,\s*(?:\([^)]*\)|[A-Za-z_$]\w*)\s*=>\s*\{[\s\S]{0,260}?\bset[A-Z]\w*\s*\(/g;
    let hfMatch;
    while ((hfMatch = highFreqStateRe.exec(code)) !== null) {
      pushFinding(findings, ignores, {
        id: "R15-STATE-IN-HIGH-FREQ-LISTENER",
        tier: "reflex",
        file: relPath,
        line: lineNumberAt(code, hfMatch.index),
        message: "Calling React setState inside mousemove/pointermove causes 60fps re-renders; use useMotionValue, gsap.quickTo, or CSS variables.",
      });
    }

    // Reflex R20: Animated custom <canvas> or WebGL loop must cap DPR and pause when offscreen or tab-hidden
    if (!uiPrimitive && /\brequestAnimationFrame\s*\(/.test(code)) {
      const canvasOrGlMatch =
        /getContext\s*\(\s*["'](?:2d|webgl2?)["']\s*\)|\bWebGLRenderer\b|\bnew\s+Renderer\b/.exec(code);
      if (canvasOrGlMatch) {
        const hasDprCap =
          /Math\.min\s*\([^)]*devicePixelRatio|dpr\s*=\s*Math\.min|setPixelRatio\s*\(\s*Math\.min/.test(code);
        const hasOffscreenPause =
          /\bIntersectionObserver\b|\bvisibilitychange\b|\bdocument\.hidden\b/.test(code);
        if (!hasDprCap || !hasOffscreenPause) {
          pushFinding(findings, ignores, {
            id: "R20-UNOPTIMIZED-CANVAS-OR-WEBGL",
            tier: "reflex",
            file: relPath,
            line: lineNumberAt(code, canvasOrGlMatch.index),
            message:
              "Animated <canvas>/WebGL loop must cap DPR (Math.min(devicePixelRatio, 1.5)) and pause offscreen/tab-hidden via IntersectionObserver + visibilitychange (mo-design-signature).",
          });
        }
      }
    }

    // Reflex R21 (JS/TSX): Full-bleed <section>/<main> onPointerMove mutating CSS vars OR stacked Hero backdrop-blur-*
    if (!uiPrimitive && jsx) {
      const sectionPtrMatch = /<(?:section|main)\b[^>]*\bon(?:Pointer|Mouse)Move\s*=/.exec(code);
      if (sectionPtrMatch && /style\.setProperty\s*\(\s*["']--/.test(code)) {
        pushFinding(findings, ignores, {
          id: "R21-PAINT-THRASH-EFFECTS",
          tier: "reflex",
          file: relPath,
          line: lineNumberAt(code, sectionPtrMatch.index),
          message:
            "Mutating CSS custom properties via onPointerMove on a full-bleed <section>/<main> triggers subtree style recalc and radial-gradient repaints every frame; use static directional scrims or a rAF-throttled translate3d element.",
        });
      }

      if (/(?:^|\/)[^/]*[Hh]ero[^/]*\.(?:tsx|jsx)$/.test(relPath)) {
        const heroBlurs = [...code.matchAll(/\bbackdrop-blur-(?:sm|md|lg|xl|2xl)\b/g)];
        if (heroBlurs.length >= 2) {
          pushFinding(findings, ignores, {
            id: "R21-PAINT-THRASH-EFFECTS",
            tier: "reflex",
            file: relPath,
            line: lineNumberAt(code, heroBlurs[1].index),
            message: `Stacking ${heroBlurs.length} backdrop-blur-* surfaces inside a Hero component causes heavy GPU compositing lag; replace Hero backdrop blurs with crisp matte translucent fills.`,
          });
        }
      }
    }

    // Finish P04: GSAP or Lenis usage without prefers-reduced-motion handling
    const motionImport = /\bfrom\s+["'](?:gsap|lenis)(?:\/[^"']+)?["']/.exec(code);
    const isOnlyUseLenis =
      /\bimport\s*\{\s*useLenis\s*\}\s*from\s*["']lenis\/react["']/.test(code) &&
      !/\bgsap\b|\bnew\s+Lenis\b|\bReactLenis\b/.test(code);
    if (
      motionImport &&
      !isOnlyUseLenis &&
      !/prefers-reduced-motion|useReducedMotion|matchMedia/.test(code)
    ) {
      pushFinding(findings, ignores, {
        id: "P04-ANIMATION-MISSING-REDUCED-MOTION",
        tier: "finish",
        file: relPath,
        line: lineNumberAt(code, motionImport.index),
        message: "GSAP/Lenis imported without prefers-reduced-motion or useReducedMotion check.",
      });
    }

    // Finish P05: Full motion import without LazyMotion
    const fullMotionImport =
      /\bimport\s*\{[^}]*\bmotion\b[^}]*\}\s*from\s*["'](?:framer-motion|motion\/react)["']/.exec(code);
    if (fullMotionImport && !/\bLazyMotion\b/.test(code)) {
      pushFinding(findings, ignores, {
        id: "P05-FULL-MOTION-IMPORT",
        tier: "finish",
        file: relPath,
        line: lineNumberAt(code, fullMotionImport.index),
        message: "Full `motion` imported without LazyMotion; prefer <LazyMotion features={domAnimation} strict> + `m` (~4.6 KB).",
      });
    }
  }

  // Reflex R21 (CSS): Animated @property driving gradient paint every frame
  if (filePath.endsWith(".css") && mode !== "dashboard") {
    const propRe = /@property\s+(--[\w-]+)/g;
    let propMatch;
    while ((propMatch = propRe.exec(code)) !== null) {
      const propName = propMatch[1];
      const escaped = propName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const animatedInKeyframes = new RegExp(`@keyframes[\\s\\S]*?${escaped}\\s*:`).test(code);
      const usedInGradient = new RegExp(
        `(?:conic|radial|linear)-gradient\\([\\s\\S]*?var\\(\\s*${escaped}\\b`
      ).test(code);
      if (animatedInKeyframes && usedInGradient) {
        pushFinding(findings, ignores, {
          id: "R21-PAINT-THRASH-EFFECTS",
          tier: "reflex",
          file: relPath,
          line: lineNumberAt(code, propMatch.index),
          message: `Animating CSS @property ${propName} inside a gradient forces continuous full-area repaints; use a static optical top edge hairline + GPU opacity hover instead.`,
        });
      }
    }
  }

  return findings;
}

function checkLenisCssConflict(files, rootDir, mode) {
  if (mode === "dashboard") return [];
  let usesLenis = false;
  const cssSmoothHits = [];

  for (const filePath of files) {
    const raw = readFileSync(filePath, "utf8");
    const code = stripCommentsPreservingLines(raw);
    if (isScriptFile(filePath)) {
      if (/\bfrom\s+["']lenis(?:\/react)?["']|require\(["']lenis(?:\/react)?["']\)/.test(code)) {
        usesLenis = true;
      }
    } else if (filePath.endsWith(".css")) {
      const ignores = extractIgnores(raw);
      const relPath = path.relative(rootDir, filePath).replace(/\\/g, "/");
      const m = /scroll-behavior\s*:\s*smooth\b/i.exec(code);
      if (m) {
        cssSmoothHits.push({
          ignores,
          finding: {
            id: "R10-LENIS-SMOOTH-SCROLL-CONFLICT",
            tier: "reflex",
            file: relPath,
            line: lineNumberAt(code, m.index),
            message: "CSS scroll-behavior: smooth conflicts with Lenis; use scroll-behavior: auto on html.",
          },
        });
      }
    }
  }

  if (!usesLenis || cssSmoothHits.length === 0) return [];
  const findings = [];
  for (const hit of cssSmoothHits) {
    pushFinding(findings, hit.ignores, hit.finding);
  }
  return findings;
}

function checkLenisRouteScrollReset(files, rootDir, mode) {
  if (mode === "dashboard") return [];
  const lenisMounts = [];
  let hasRouteReset = false;

  for (const filePath of files) {
    if (!isScriptFile(filePath)) continue;
    const relPath = path.relative(rootDir, filePath).replace(/\\/g, "/");
    if (isAdminPath(relPath) || isUiPrimitivePath(relPath)) continue;

    const raw = readFileSync(filePath, "utf8");
    const ignores = extractIgnores(raw);
    const code = stripCommentsPreservingLines(raw);

    const mountMatch = /\bnew\s+Lenis\s*\(|<ReactLenis\b/.exec(code);
    if (mountMatch) {
      lenisMounts.push({
        ignores,
        finding: {
          id: "R22-LENIS-MISSING-ROUTE-SCROLL-RESET",
          tier: "reflex",
          file: relPath,
          line: lineNumberAt(code, mountMatch.index),
          message:
            "Lenis smooth scroll mounted without Next.js route-change scroll-to-top reset (usePathname + lenis.scrollTo(0, { immediate: true, force: true }) + window.scrollTo); navigating between pages will retain stale scroll offset.",
        },
      });
    }

    if (/\b(?:usePathname|router\.events)\b/.test(code) && /\.scrollTo\s*\(/.test(code)) {
      hasRouteReset = true;
    }
  }

  if (lenisMounts.length === 0 || hasRouteReset) return [];
  const findings = [];
  for (const hit of lenisMounts) {
    pushFinding(findings, hit.ignores, hit.finding);
  }
  return findings;
}

function findNextAppRoots(targetDir) {
  const candidates = [path.join(targetDir, "app"), path.join(targetDir, "src", "app")];
  return candidates.filter((dir) => existsSync(dir) && statSync(dir).isDirectory());
}

function checkProjectSeoEssentials(targetDir, mode) {
  if (mode === "dashboard") return [];
  const appRoots = findNextAppRoots(targetDir);
  if (appRoots.length === 0) return [];

  const findings = [];
  for (const appRoot of appRoots) {
    const layoutNames = ["layout.tsx", "layout.jsx", "layout.ts", "layout.js"];
    const rootLayoutCandidates = layoutNames
      .map((f) => path.join(appRoot, f))
      .filter((p) => existsSync(p));
    const localizedLayoutCandidates = ["[locale]", "[lang]"].flatMap((seg) =>
      layoutNames.map((f) => path.join(appRoot, seg, f)).filter((p) => existsSync(p))
    );
    const allLayoutCandidates = [...rootLayoutCandidates, ...localizedLayoutCandidates];
    if (allLayoutCandidates.length === 0) continue;

    const relRoot = path.relative(targetDir, appRoot).replace(/\\/g, "/") || "app";
    const hasSitemap = ["sitemap.ts", "sitemap.tsx", "sitemap.js"].some((f) =>
      existsSync(path.join(appRoot, f))
    );
    const hasRobots = ["robots.ts", "robots.tsx", "robots.js"].some((f) =>
      existsSync(path.join(appRoot, f))
    );

    if (!hasSitemap) {
      findings.push({
        id: "F05-SEO-MISSING-ESSENTIALS",
        tier: "floor",
        file: `${relRoot}/sitemap.ts`,
        line: 1,
        message: "Missing dynamic sitemap.ts in Next.js App Router root.",
      });
    }
    if (!hasRobots) {
      findings.push({
        id: "F05-SEO-MISSING-ESSENTIALS",
        tier: "floor",
        file: `${relRoot}/robots.ts`,
        line: 1,
        message: "Missing robots.ts in Next.js App Router root.",
      });
    }

    const hasMetadata = allLayoutCandidates.some((layoutPath) => {
      const layoutText = stripCommentsPreservingLines(readFileSync(layoutPath, "utf8"));
      return /\bexport\s+(?:const\s+metadata|async\s+function\s+generateMetadata|function\s+generateMetadata)\b/.test(
        layoutText
      );
    });
    if (!hasMetadata) {
      const primaryLayout = localizedLayoutCandidates[0] || rootLayoutCandidates[0];
      findings.push({
        id: "F05-SEO-MISSING-ESSENTIALS",
        tier: "floor",
        file: path.relative(targetDir, primaryLayout).replace(/\\/g, "/"),
        line: 1,
        message: "Root layout lacks exported metadata or generateMetadata().",
      });
    }
  }
  return findings;
}

const DEFAULT_STARTER_FONTS = new Set(["Inter", "Geist", "Geist_Mono", "Roboto", "Open_Sans"]);
const MONO_FONTS = new Set(["JetBrains_Mono", "Fira_Code", "Source_Code_Pro", "IBM_Plex_Mono", "Space_Mono", "Geist_Mono"]);

const STARTER_PUBLIC_SVGS = new Set([
  "next.svg",
  "vercel.svg",
  "globe.svg",
  "window.svg",
  "file.svg",
]);

function hasBespokePublicVisual(publicDir) {
  const visualExts = new Set([".webp", ".png", ".jpg", ".jpeg", ".avif", ".mp4", ".webm"]);
  let found = false;
  function scan(dir) {
    if (found) return;
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (entry.isDirectory()) {
        scan(path.join(dir, entry.name));
      } else if (entry.isFile()) {
        const lower = entry.name.toLowerCase();
        const ext = path.extname(lower);
        if (visualExts.has(ext) || (ext === ".svg" && !STARTER_PUBLIC_SVGS.has(lower))) {
          found = true;
          return;
        }
      }
    }
  }
  scan(publicDir);
  return found;
}

function checkProjectVisualAndMotionCraft(targetDir, files, mode) {
  if (mode === "dashboard") return [];
  const appRoots = findNextAppRoots(targetDir);
  if (appRoots.length === 0) return [];

  const findings = [];

  // Finish P06: Next.js site with public/ containing only starter SVGs and no external Image imagery
  const publicDir = path.join(targetDir, "public");
  if (existsSync(publicDir) && statSync(publicDir).isDirectory()) {
    const hasPublicArt = hasBespokePublicVisual(publicDir);
    let hasRemoteVisual = false;
    if (!hasPublicArt) {
      for (const file of files) {
        if (!isJsxFile(file)) continue;
        const relPath = path.relative(targetDir, file).replace(/\\/g, "/");
        if (isAdminPath(relPath)) continue;
        const code = stripCommentsPreservingLines(readFileSync(file, "utf8"));
        if (/<(?:Image|img)[^>]*\bsrc\s*=\s*(?:["']https?:\/\/|\{["'`]https?:\/\/)/.test(code)) {
          hasRemoteVisual = true;
          break;
        }
      }
    }
    if (!hasPublicArt && !hasRemoteVisual) {
      findings.push({
        id: "P06-NO-BESPOKE-VISUAL-ASSETS",
        tier: "finish",
        file: "public",
        line: 1,
        message:
          "Only starter SVGs in public/ and no bespoke imagery; generate studio visuals or photography in public/images/ to avoid sterile wireframe sites.",
      });
    }
  }

  // Finish P07: motion or gsap installed in package.json without active scroll/entrance choreography
  const pkgPath = path.join(targetDir, "package.json");
  if (existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
      const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
      const hasMotionPkg = Boolean(deps.motion || deps["framer-motion"] || deps.gsap);
      if (hasMotionPkg) {
        let hasActiveChoreography = false;
        for (const file of files) {
          if (!isScriptFile(file)) continue;
          const relPath = path.relative(targetDir, file).replace(/\\/g, "/");
          if (isAdminPath(relPath) || isUiPrimitivePath(relPath)) continue;
          const code = stripCommentsPreservingLines(readFileSync(file, "utf8"));
          if (/\b(?:whileInView|useScroll|ScrollTrigger|gsap\.(?:from|to|fromTo|timeline))\b/.test(code)) {
            hasActiveChoreography = true;
            break;
          }
        }
        if (!hasActiveChoreography) {
          findings.push({
            id: "P07-MOTION-INSTALLED-BUT-STATIC",
            tier: "finish",
            file: "package.json",
            line: 1,
            message:
              "motion/gsap is installed but public components have zero scroll or entrance choreography (whileInView / useScroll / ScrollTrigger).",
          });
        }
      }
    } catch {
      // Ignore malformed package.json
    }
  }

  // Finish P08: Hero must enforce full-viewport height (min-h-[100svh] / min-h-screen) on public homepages
  const homeCandidateSet = new Set();
  for (const appRoot of appRoots) {
    for (const seg of ["", "(site)", "[locale]", "[lang]", path.join("[locale]", "(site)"), path.join("[lang]", "(site)")]) {
      for (const ext of ["page.tsx", "page.jsx"]) {
        const candidate = path.join(appRoot, seg, ext);
        if (existsSync(candidate)) homeCandidateSet.add(path.resolve(candidate));
      }
    }
  }
  const homeAndHeroFiles = [...homeCandidateSet];
  for (const file of files) {
    if (!isJsxFile(file)) continue;
    const relPath = path.relative(targetDir, file).replace(/\\/g, "/");
    if (isAdminPath(relPath) || isUiPrimitivePath(relPath)) continue;
    if (/hero/i.test(path.basename(file))) {
      homeAndHeroFiles.push(path.resolve(file));
    }
  }
  if (homeCandidateSet.size > 0) {
    const fullViewportRe =
      /(?<![-\w])(?:min-h|h)-(?:screen|dvh|svh|\[100(?:svh|dvh|vh)\])(?![-\w/])|min-height\s*:\s*100(?:svh|dvh|vh)\b/;
    const hasFullViewportHero = homeAndHeroFiles.some((f) => {
      const code = stripCommentsPreservingLines(readFileSync(f, "utf8"));
      return fullViewportRe.test(code);
    });
    if (!hasFullViewportHero) {
      const primaryHome = path.relative(targetDir, [...homeCandidateSet][0]).replace(/\\/g, "/");
      findings.push({
        id: "P08-HERO-NOT-FULL-VIEWPORT",
        tier: "finish",
        file: primaryHome,
        line: 1,
        message:
          "Hero section lacks full-viewport height (min-h-[100svh] / min-h-screen); first fold must fill the viewport cleanly without leaking the next section.",
      });
    }
  }

  // Finish P09 + R09 fallback: All public layouts (root + [locale]/[lang]) must load >= 2 bespoke Display + Body fonts
  const layoutCandidates = [];
  for (const appRoot of appRoots) {
    for (const seg of ["", "[locale]", "[lang]"]) {
      for (const lf of ["layout.tsx", "layout.jsx", "layout.ts", "layout.js"]) {
        const p = path.join(appRoot, seg, lf);
        if (existsSync(p)) layoutCandidates.push(p);
      }
    }
  }
  if (layoutCandidates.length > 0) {
    let anyNextFont = false;
    const bespokeFonts = new Set();
    let localFontCount = 0;
    for (const lfPath of layoutCandidates) {
      const code = stripCommentsPreservingLines(readFileSync(lfPath, "utf8"));
      const fontImportMatch = /import\s*\{([^}]*)\}\s*from\s*["']next\/font\/google["']/.exec(code);
      if (fontImportMatch) {
        anyNextFont = true;
        const imported = (fontImportMatch[1] || "")
          .split(",")
          .map((s) => s.replace(/\bas\b.*$/, "").trim())
          .filter(Boolean);
        for (const f of imported) {
          if (!DEFAULT_STARTER_FONTS.has(f) && !MONO_FONTS.has(f)) {
            bespokeFonts.add(f);
          }
        }
      }
      if (/next\/font\/local/.test(code)) {
        anyNextFont = true;
        const localMatches = code.match(/\blocalFont\s*\(/g);
        if (localMatches) localFontCount += localMatches.length;
      }
    }
    const primaryLayout = path.relative(targetDir, layoutCandidates[0]).replace(/\\/g, "/");
    if (!anyNextFont) {
      findings.push({
        id: "R09-UNTOUCHED-INTER-FONT",
        tier: "reflex",
        file: primaryLayout,
        line: 1,
        message:
          "Public App Router layouts import zero next/font faces (falls back to system/default fonts); configure bespoke Display + Body fonts via next/font.",
      });
    }
    if (bespokeFonts.size + localFontCount < 2) {
      findings.push({
        id: "P09-MISSING-DISPLAY-BODY-FONT-PAIRING",
        tier: "finish",
        file: primaryLayout,
        line: 1,
        message:
          "Root layout defines fewer than 2 bespoke non-default display/body fonts; pair distinct Display + Body typography (and AR+EN pairs on bilingual sites).",
      });
    }
  }

  // Finish P12: Multi-section public sites (>= 3 sections) must include >= 2 distinct signature 60fps interactive primitives
  let publicSectionCount = 0;
  const signatureCategories = new Set();
  for (const file of files) {
    const relPath = path.relative(targetDir, file).replace(/\\/g, "/");
    if (isAdminPath(relPath) || isUiPrimitivePath(relPath)) continue;
    const raw = readFileSync(file, "utf8");
    const code = stripCommentsPreservingLines(raw);

    if (isJsxFile(file)) {
      const secMatches = code.match(/<section\b/g);
      if (secMatches) publicSectionCount += secMatches.length;

      if (/\blayoutId\s*=/.test(code)) signatureCategories.add("layout-morph");
      if (/\bsticky\s+top-/.test(code)) signatureCategories.add("sticky-stage");
      if (/type\s*=\s*["']range["']|aria-valuetext|role\s*=\s*["']slider["']|--split\b/.test(code)) {
        signatureCategories.add("scrubber-or-sandbox");
      }
      if (/hover:flex-\[|data-active.*flex-\[|flex-\[[2-5](?:\.\d+)?\]/.test(code)) {
        signatureCategories.add("expanding-gallery");
      }
      if (/<canvas\b/.test(code) && /\bIntersectionObserver\b/.test(code)) {
        signatureCategories.add("culled-canvas");
      }
    }

    if (
      /style\.setProperty\s*\(\s*["']--(?:mx|my|x|y|mouse|cursor|spot)/.test(code) ||
      (/\b(?:onPointerMove|onMouseMove)\b/.test(code) &&
        (/--(?:mx|my|spot|cursor)/.test(code) || /\btranslate3d\s*\(/.test(code)))
    ) {
      signatureCategories.add("cursor-specular");
    }
    if (/\b(?:useScroll|useTransform|ScrollTrigger|animation-timeline\s*:)\b/.test(code)) {
      signatureCategories.add("scroll-linked");
    }
    if (/\bborder-beam\b|conic-gradient\(/.test(code)) {
      signatureCategories.add("border-beam");
    }
  }

  if (homeCandidateSet.size > 0 && publicSectionCount >= 3 && signatureCategories.size < 2) {
    const primaryHome = path.relative(targetDir, [...homeCandidateSet][0]).replace(/\\/g, "/");
    findings.push({
      id: "P12-MISSING-SIGNATURE-INTERACTIVE-CRAFT",
      tier: "finish",
      file: primaryHome,
      line: 1,
      message:
        "Multi-section public site lacks signature 60fps interactive primitives (found < 2 techniques); integrate >= 3 patterns from mo-design-signature (BorderBeam, SpecularCard, CompareScrubber, ExpandingAccordionGallery, TracingSpineTimeline, MorphingPillTabs).",
    });
  }

  // Finish P13: Multi-section public sites must ship a Living Hero stage (never a static wallpaper photo + static text)
  if (homeCandidateSet.size > 0 && publicSectionCount >= 3 && homeAndHeroFiles.length > 0) {
    const livingHeroRe =
      /\b(?:useMotionValue|useSpring|useScroll|ScrollTrigger|AnimatePresence|useState|onPointerMove|border-beam|IntersectionObserver)\b|--(?:hx|hy|mx|my)\b|animation-timeline\s*:/;
    const hasLivingHero = homeAndHeroFiles.some((f) => {
      const code = stripCommentsPreservingLines(readFileSync(f, "utf8"));
      return livingHeroRe.test(code);
    });
    if (!hasLivingHero) {
      const primaryHero = path.relative(targetDir, homeAndHeroFiles[homeAndHeroFiles.length - 1]).replace(/\\/g, "/");
      findings.push({
        id: "P13-STATIC-HERO-STAGE",
        tier: "finish",
        file: primaryHero,
        line: 1,
        message:
          "Hero section uses static imagery/text without interactive depth or kinetic choreography; adopt a Living Hero archetype (LH1–LH5: scene switcher, WebGL light rays, 3D plate, or live sandbox) via mo-design-signature.",
      });
    }
  }

  return findings;
}

const DIRECTIONAL_PHOSPHOR_ICONS =
  "ArrowRight|ArrowLeft|CaretRight|CaretLeft|CaretDoubleRight|CaretDoubleLeft|ArrowBendUpRight|ArrowBendUpLeft|SignIn|SignOut|PaperPlaneRight";
const SYMMETRICAL_PHOSPHOR_ICONS =
  "Check|CheckCircle|ShieldCheck|Clock|MagnifyingGlass|Plus|X|GlobeSimple|Calculator|Trash|PencilSimple";

function checkRtlAndLocaleIntegrity(targetDir, files) {
  const findings = [];
  const appRoots = findNextAppRoots(targetDir);
  const hasBilingualDir = appRoots.some(
    (root) => existsSync(path.join(root, "[locale]")) || existsSync(path.join(root, "[lang]"))
  );

  let hasRtlOrArabic = hasBilingualDir;
  let hasHtmlDirSync = false;

  for (const filePath of files) {
    const raw = readFileSync(filePath, "utf8");
    const code = stripCommentsPreservingLines(raw);
    if (/\bdocument\.documentElement\.dir\b/.test(code)) {
      hasHtmlDirSync = true;
    }
    if (!hasRtlOrArabic && (/dir\s*=\s*["']rtl["']|next-intl|[\u0600-\u06FF]/.test(code))) {
      hasRtlOrArabic = true;
    }
  }

  // R17 & R19: RTL directional/symmetrical icons + tight Arabic typography
  if (hasRtlOrArabic) {
    const dirTagRe = new RegExp(
      `<(?:${DIRECTIONAL_PHOSPHOR_ICONS})(?=[\\s/>])(?:[^>"'{}]|"[^"]*"|'[^']*'|\\{[^}]*\\})*?>`,
      "g"
    );
    const symTagRe = new RegExp(
      `<(?:${SYMMETRICAL_PHOSPHOR_ICONS})(?=[\\s/>])(?:[^>"'{}]|"[^"]*"|'[^']*'|\\{[^}]*\\})*?>`,
      "g"
    );
    const mirrorHintRe = /rtl:rotate-180|rtl:-scale-x-100|rtl:scale-x-\[-1\]|scale-x-\[-1\]|ltr:rotate-180/;
    const headingTagRe = /<h[1-3](?=[\s>])(?:[^>"'{}]|"[^"]*"|'[^']*'|`[^`]*`|\{[^}]*\})*>/g;
    const tightLeadingTokenRe =
      /(?<![-\w/])(?:[\w-]+:)*(?:leading-none|leading-tight|leading-\[1\.[0-2]\d*\])(?![-\w/])/g;
    const negTrackingTokenRe =
      /(?<![-\w/])(?:[\w-]+:)*(?:tracking-tight(?:er)?|tracking-\[-\d[^\]\s]*\])(?![-\w/])/g;

    for (const filePath of files) {
      if (!isJsxFile(filePath)) continue;
      const relPath = path.relative(targetDir, filePath).replace(/\\/g, "/");
      if (isUiPrimitivePath(relPath)) continue;

      const raw = readFileSync(filePath, "utf8");
      const ignores = extractIgnores(raw);
      const code = stripCommentsPreservingLines(raw);

      let m;
      dirTagRe.lastIndex = 0;
      while ((m = dirTagRe.exec(code)) !== null) {
        if (!mirrorHintRe.test(m[0])) {
          const iconName = /^<([A-Za-z0-9_]+)/.exec(m[0])?.[1] || "ArrowRight";
          pushFinding(findings, ignores, {
            id: "R17-RTL-DIRECTIONAL-ICON",
            tier: "reflex",
            file: relPath,
            line: lineNumberAt(code, m.index),
            message: `Directional icon <${iconName}> in RTL/bilingual project lacks rtl:rotate-180 (or rtl:-scale-x-100); arrows must flip between AR and EN.`,
          });
        }
      }

      symTagRe.lastIndex = 0;
      while ((m = symTagRe.exec(code)) !== null) {
        if (/rtl:rotate-180|rtl:-scale-x-100/.test(m[0])) {
          const iconName = /^<([A-Za-z0-9_]+)/.exec(m[0])?.[1] || "Icon";
          pushFinding(findings, ignores, {
            id: "R17-RTL-DIRECTIONAL-ICON",
            tier: "reflex",
            file: relPath,
            line: lineNumberAt(code, m.index),
            message: `Symmetrical/non-directional icon <${iconName}> must NOT use rtl:rotate-180 in RTL; it renders upside-down/backwards.`,
          });
        }
      }

      headingTagRe.lastIndex = 0;
      while ((m = headingTagRe.exec(code)) !== null) {
        if (/\bdir\s*=\s*["'{`]?ltr\b/.test(m[0])) continue;
        tightLeadingTokenRe.lastIndex = 0;
        let tm;
        while ((tm = tightLeadingTokenRe.exec(m[0])) !== null) {
          const tok = tm[0];
          if (/^ltr:|:ltr:/.test(tok)) continue;
          pushFinding(findings, ignores, {
            id: "R19-ARABIC-TIGHT-TYPOGRAPHY",
            tier: "reflex",
            file: relPath,
            line: lineNumberAt(code, m.index),
            message: `Tight Latin line-height '${tok}' on Arabic/RTL heading causes diacritics and descenders to collide; use leading-[1.36..1.45] with optional ltr:${tok}.`,
          });
        }
      }

      const codeLines = code.split("\n");
      codeLines.forEach((lineText, idx) => {
        if (/\bdir\s*=\s*["'{`]?ltr\b/.test(lineText)) return;
        negTrackingTokenRe.lastIndex = 0;
        let nm;
        while ((nm = negTrackingTokenRe.exec(lineText)) !== null) {
          const tok = nm[0];
          if (/^ltr:|:ltr:/.test(tok)) continue;
          pushFinding(findings, ignores, {
            id: "R19-ARABIC-TIGHT-TYPOGRAPHY",
            tier: "reflex",
            file: relPath,
            line: idx + 1,
            message: `Negative letter-spacing '${tok}' breaks joined Arabic cursive glyphs; scope it to ltr:${tok} only.`,
          });
        }
      });
    }
  }

  // R18: Persistent root layout <html dir=...> in [locale]/[lang] apps without client document.documentElement.dir sync
  if (hasBilingualDir && !hasHtmlDirSync) {
    for (const appRoot of appRoots) {
      for (const lf of ["layout.tsx", "layout.jsx", "layout.ts", "layout.js"]) {
        const rootLayout = path.join(appRoot, lf);
        if (!existsSync(rootLayout)) continue;
        const raw = readFileSync(rootLayout, "utf8");
        const ignores = extractIgnores(raw);
        const code = stripCommentsPreservingLines(raw);
        if (/<html\b[^>]*\bdir\s*=/.test(code)) {
          const relLayout = path.relative(targetDir, rootLayout).replace(/\\/g, "/");
          pushFinding(findings, ignores, {
            id: "R18-STALE-HTML-DIR-SYNC",
            tier: "reflex",
            file: relLayout,
            line: 1,
            message:
              'Bilingual [locale] app sets <html dir=...> in persistent root layout without client document.documentElement.dir sync; Tailwind [dir="rtl"] * will flip arrows backwards after AR <-> EN client navigation.',
          });
        }
      }
    }
  }

  return findings;
}

export function runLint(targetDir, options = {}) {
  const absTarget = path.resolve(targetDir);
  const mode = options.mode || "all";
  const files = walkFiles(absTarget);
  const findings = [];

  for (const file of files) {
    findings.push(...lintFile(file, absTarget, mode));
  }
  findings.push(...checkLenisCssConflict(files, absTarget, mode));
  findings.push(...checkLenisRouteScrollReset(files, absTarget, mode));
  if (existsSync(absTarget) && statSync(absTarget).isDirectory()) {
    findings.push(...checkProjectSeoEssentials(absTarget, mode));
    findings.push(...checkProjectVisualAndMotionCraft(absTarget, files, mode));
    findings.push(...checkRtlAndLocaleIntegrity(absTarget, files));
  }

  const counts = {
    floor: findings.filter((f) => f.tier === "floor").length,
    reflex: findings.filter((f) => f.tier === "reflex").length,
    finish: findings.filter((f) => f.tier === "finish").length,
  };

  let exitCode = 0;
  if (counts.floor > 0) exitCode = 2;
  else if (options.strict && counts.reflex > 0) exitCode = 1;

  return { target: absTarget, filesScanned: files.length, counts, findings, exitCode };
}

function formatTextReport(result) {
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

if (import.meta.url === `file://${process.argv[1]}`) {
  const opts = parseArgs(process.argv.slice(2));
  const result = runLint(opts.target, opts);
  if (opts.json) {
    process.stdout.write(JSON.stringify(result, null, 2) + "\n");
  } else {
    process.stdout.write(formatTextReport(result) + "\n");
  }
  process.exit(result.exitCode);
}
