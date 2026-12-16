
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const IGNORE = new Set([".git", "node_modules"]);
const issues = [];
const checked = { html: 0, js: 0, links: 0, images: 0 };

function walk(dir) {
  let results = [];

  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE.has(item.name)) continue;

    const fullPath = path.join(dir, item.name);

    if (item.isDirectory()) {
      results = results.concat(walk(fullPath));
    } else {
      results.push(fullPath);
    }
  }

  return results;
}

function relative(file) {
  return path.relative(ROOT, file).replace(/\\/g, "/");
}

function report(type, file, message) {
  issues.push({ type, file: relative(file), message });
}

function decode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

const files = walk(ROOT);
const htmlFiles = files.filter((f) => f.endsWith(".html"));
const jsFiles = files.filter((f) => f.endsWith(".js"));

const htmlContents = new Map();

console.log("\n======================================");
console.log("       SAURABH WAFFLES AUDIT");
console.log("======================================\n");

console.log("Scanning website files...\n");

// 1. Read HTML files
for (const file of htmlFiles) {
  checked.html++;

  const content = fs.readFileSync(file, "utf8");
  htmlContents.set(path.resolve(file), content);

  if (!content.trim()) {
    report("EMPTY PAGE", file, "HTML file is empty.");
  }

  if (!/<title[^>]*>.*?<\/title>/is.test(content)) {
    report("SEO", file, "Missing page title.");
  }

  if (!/<meta[^>]+name=["']description["']/i.test(content)) {
    report("SEO", file, "Missing meta description.");
  }

  if (/<img\b(?![^>]*\balt\s*=)[^>]*>/i.test(content)) {
    report("ACCESSIBILITY", file, "Image found without an alt attribute.");
  }

  const placeholderPatterns = [
    /\[placeholder[^\]]*\]/i,
    /\bTODO\b/i,
    /\bFIXME\b/i,
    /lorem ipsum/i,
    /insert exact/i,
    /replace this/i,
    /coming soon/i,
  ];

  for (const pattern of placeholderPatterns) {
    if (pattern.test(content)) {
      report("PLACEHOLDER", file, `Possible unfinished content: ${pattern}`);
    }
  }

  if (/whatsapp/i.test(content)) {
    report("WHATSAPP", file, "WhatsApp reference found.");
  }

  if (/\$[0-9]/.test(content)) {
    report("CURRENCY", file, "Possible dollar price found.");
  }
}

// 2. Check local HTML links and assets
for (const [file, content] of htmlContents) {
  const attributes = [...content.matchAll(/\b(href|src)\s*=\s*["']([^"']+)["']/gi)];

  for (const match of attributes) {
    const attribute = match[1].toLowerCase();
    let value = decode(match[2].trim());

    if (
      !value ||
      value.startsWith("#") ||
      /^(https?:|mailto:|tel:|javascript:|data:|blob:|\/\/)/i.test(value)
    ) {
      continue;
    }

    value = value.split("#")[0].split("?")[0];
    if (!value) continue;

    checked.links++;

    const target = value.startsWith("/")
      ? path.resolve(ROOT, "." + value)
      : path.resolve(path.dirname(file), value);

    let actualTarget = target;

    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
      actualTarget = path.join(target, "index.html");
    }

    if (!fs.existsSync(actualTarget)) {
      report(
        "BROKEN LINK",
        file,
        `${attribute} points to missing file: ${value}`
      );
    } else if (attribute === "src" && /\.(png|jpe?g|webp|gif|svg)$/i.test(value)) {
      checked.images++;
    }
  }
}

// 3. JavaScript syntax checks
for (const file of jsFiles) {
  checked.js++;

  const result = spawnSync(process.execPath, ["--check", file], {
    encoding: "utf8",
    windowsHide: true,
  });

  if (result.status !== 0) {
    report(
      "JAVASCRIPT",
      file,
      (result.stderr || result.stdout || "Syntax check failed").trim()
    );
  }
}

// 4. Final report
console.log("Files checked:");
console.log(`HTML pages:       ${checked.html}`);
console.log(`JavaScript files: ${checked.js}`);
console.log(`Local references: ${checked.links}`);
console.log(`Image references: ${checked.images}`);

console.log("\n======================================");
console.log("             RESULTS");
console.log("======================================\n");

if (issues.length === 0) {
  console.log("No issues detected by these checks.");
} else {
  for (const issue of issues) {
    console.log(`[${issue.type}] ${issue.file}`);
    console.log(`  ${issue.message}\n`);
  }
}

console.log("--------------------------------------");
console.log(`Total issues flagged: ${issues.length}`);
console.log("--------------------------------------\n");

const reportPath = path.join(ROOT, "audit-report.txt");

fs.writeFileSync(
  reportPath,
  [
    "SAURABH WAFFLES - AUDIT REPORT",
    `HTML pages: ${checked.html}`,
    `JavaScript files: ${checked.js}`,
    `Local references: ${checked.links}`,
    `Image references: ${checked.images}`,
    `Issues: ${issues.length}`,
    "",
    ...issues.map(
      (i) => `[${i.type}] ${i.file}\n  ${i.message}\n`
    ),
  ].join("\n"),
  "utf8"
);

console.log("Full report saved to audit-report.txt");
