import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");

console.log("==> Running cross-platform production build...");

const readText = (relPath) => fs.readFileSync(path.join(root, relPath), "utf8");

for (const required of ["index.html", "styles.css", "script.js"]) {
  if (!fs.existsSync(path.join(root, required))) {
    throw new Error(`Missing required file: ${required}`);
  }
}

const html = readText("index.html");
const css = readText("styles.css");
const js = readText("script.js");

// Collect all referenced local assets from index.html and script.js
const assetRefs = new Set();
for (const match of html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)) {
  assetRefs.add(match[1]);
}
for (const match of js.matchAll(/"(assets\/[^"]+)"/g)) {
  assetRefs.add(match[1]);
}

const missingAssets = [];
for (const rel of assetRefs) {
  if (!fs.existsSync(path.join(root, rel))) {
    missingAssets.push(rel);
  }
}
if (missingAssets.length > 0) {
  throw new Error(`Missing referenced assets: ${missingAssets.join(", ")}`);
}

// Validate CSS brace balance
const openCss = (css.match(/\{/g) || []).length;
const closeCss = (css.match(/\}/g) || []).length;
if (openCss !== closeCss) {
  throw new Error(`Unbalanced CSS braces: {=${openCss} vs }=${closeCss}`);
}

// Safely minify CSS
const minCss = css
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ")
  .replace(/\s*([{:;,}])\s*/g, "$1")
  .replace(/;\}/g, "}")
  .trim();

// Clean & create dist/
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

fs.writeFileSync(path.join(dist, "index.html"), html, "utf8");
fs.writeFileSync(path.join(dist, "styles.css"), minCss, "utf8");
fs.writeFileSync(path.join(dist, "script.js"), js, "utf8");

for (const rel of assetRefs) {
  const srcFile = path.join(root, rel);
  const dstFile = path.join(dist, rel);
  fs.mkdirSync(path.dirname(dstFile), { recursive: true });
  fs.copyFileSync(srcFile, dstFile);
}

console.log(`Verified ${assetRefs.size} referenced assets (0 missing).`);
console.log(
  `CSS minified: ${(css.length / 1024).toFixed(1)} KB -> ${(minCss.length / 1024).toFixed(1)} KB`
);
console.log("Production bundle ready in dist/");
