// Copies canonical brand assets from packages/sternbild-docs/sternbild_docs/assets/brand into public/assets.
// Plain Node (18 or later) with no external dependencies.

import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const sourceRoot = join(root, "packages", "sternbild-docs", "sternbild_docs", "assets", "brand");
const targetRoot = join(root, "public", "assets");

if (!existsSync(sourceRoot)) {
  throw new Error(`Brand asset source directory is missing: ${relative(root, sourceRoot)}`);
}

let total = 0;
let copied = 0;

function syncDirectory(sourceDir, targetDir) {
  mkdirSync(targetDir, { recursive: true });
  const entries = readdirSync(sourceDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    const sourcePath = join(sourceDir, entry.name);
    const targetPath = join(targetDir, entry.name);
    if (entry.isDirectory()) {
      syncDirectory(sourcePath, targetPath);
      continue;
    }
    if (!entry.isFile()) continue;
    total += 1;
    const same = existsSync(targetPath) && readFileSync(sourcePath).equals(readFileSync(targetPath));
    if (!same) {
      copyFileSync(sourcePath, targetPath);
      copied += 1;
    }
  }
}

syncDirectory(sourceRoot, targetRoot);

// The docs theme's stylesheet is published beside the shared bar, so every docs site loads the current styles.
const docsCss = join(root, "packages", "sternbild-docs", "sternbild_docs", "theme", "assets", "sternbild.css");
const sharedDir = join(root, "public", "shared");
mkdirSync(sharedDir, { recursive: true });
const docsCssTarget = join(sharedDir, "sternbild-docs.css");
if (!existsSync(docsCssTarget) || !readFileSync(docsCss).equals(readFileSync(docsCssTarget))) copyFileSync(docsCss, docsCssTarget);

// Filter-free copies for on-page display: Safari draws SVG filters (the soft shadows and the beam blur) at a low
// resolution, so the marks look pixelated. Each top-level SVG with a filter gets a "-web.svg" twin without filters.
let webCopies = 0;
for (const name of readdirSync(targetRoot)) {
  if (!name.endsWith(".svg") || name.endsWith("-web.svg")) continue;
  const svg = readFileSync(join(targetRoot, name), "utf8");
  if (!svg.includes("<filter")) continue;
  const clean = svg.replace(/<filter\b[\s\S]*?<\/filter>\s*/g, "").replace(/\s*filter="url\(#[^)]*\)"/g, "");
  const webPath = join(targetRoot, name.replace(/\.svg$/, "-web.svg"));
  if (!existsSync(webPath) || readFileSync(webPath, "utf8") !== clean) writeFileSync(webPath, clean);
  webCopies += 1;
}

if (total === 0) {
  throw new Error(`No brand assets found in ${relative(root, sourceRoot)}`);
}

console.log(
  `Brand assets synced to ${relative(root, targetRoot)} (${total} files, ${copied} updated, ${webCopies} web copies).`,
);
