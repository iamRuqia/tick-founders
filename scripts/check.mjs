// Quality gate for the founders sites. Runs in CI and with `npm run check`.
// No dependencies: it only uses Node's built-in modules.
//
// For every HTML page it checks that:
//   1. every inline <script> compiles (a syntax error fails the build),
//   2. the page has a language, a viewport tag, a <title> and a description,
//   3. every relative link points at a page that exists in this repo.

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name.startsWith(".") || name === "node_modules") return [];
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return htmlFiles(full);
    return name.endsWith(".html") ? [full] : [];
  });
}

const problems = [];
const pages = htmlFiles(root);

for (const file of pages) {
  const name = relative(root, file);
  const html = readFileSync(file, "utf8");

  // 1. Inline scripts must compile.
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  scripts.forEach((code, i) => {
    try {
      new vm.Script(code, { filename: `${name} <script #${i + 1}>` });
    } catch (err) {
      problems.push(`${name}: script #${i + 1} does not compile: ${err.message}`);
    }
  });

  // 2. The basics every page needs.
  const required = {
    'lang attribute on <html>': /<html[^>]*\slang="[a-z-]+"/i,
    "viewport meta tag": /<meta[^>]+name="viewport"/i,
    "<title>": /<title>[^<]+<\/title>/i,
    "meta description": /<meta[^>]+name="description"/i,
  };
  for (const [label, pattern] of Object.entries(required)) {
    if (!pattern.test(html)) problems.push(`${name}: missing ${label}`);
  }

  // 3. Relative links must resolve to a page in the repo.
  for (const [, href] of html.matchAll(/href="([^"#?]+)"/g)) {
    if (/^(https?:|mailto:|tel:|\/\/)/.test(href)) continue;
    let target = resolve(dirname(file), href);
    if (href.endsWith("/")) target = join(target, "index.html");
    if (!existsSync(target)) problems.push(`${name}: broken link "${href}"`);
  }

  console.log(`✓ ${name} (${scripts.length} script${scripts.length === 1 ? "" : "s"}, ${html.split("\n").length} lines)`);
}

if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`\nAll ${pages.length} pages passed.`);
