#!/usr/bin/env node
import { existsSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

const root = resolve(process.argv[2] || process.cwd());
const candidateDirs = [
  "src/components",
  "src/ui",
  "src/shared",
  "src/design-system",
  "components",
  "app/components",
  "packages/ui",
].map((dir) => join(root, dir));

const componentExtensions = new Set([".tsx", ".jsx"]);
const maxFiles = 250;
const files = [];

function walk(dir) {
  if (!existsSync(dir) || files.length >= maxFiles) return;
  for (const entry of readdirSync(dir).sort()) {
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      if (!["node_modules", "dist", "build", ".next"].includes(entry)) walk(path);
      continue;
    }
    if (componentExtensions.has(extname(entry))) files.push(relative(root, path));
    if (files.length >= maxFiles) return;
  }
}

for (const dir of candidateDirs) walk(dir);

const result = {
  root,
  searchedDirectories: candidateDirs.filter(existsSync).map((dir) => relative(root, dir)),
  componentFiles: files,
  truncated: files.length >= maxFiles,
};

console.log(JSON.stringify(result, null, 2));

