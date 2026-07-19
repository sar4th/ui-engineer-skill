#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

const root = resolve(process.argv[2] || process.cwd());
const maxFiles = 200;
const themeFiles = [];

const directCandidates = [
  "tailwind.config.js",
  "tailwind.config.cjs",
  "tailwind.config.mjs",
  "tailwind.config.ts",
  "src/styles/globals.css",
  "src/styles/global.css",
  "src/index.css",
  "src/App.css",
  "app/globals.css",
  "styles/globals.css",
  "theme.ts",
  "src/theme.ts",
  "src/theme/index.ts",
];

for (const file of directCandidates) {
  if (existsSync(join(root, file))) themeFiles.push(file);
}

function walkForCss(dir) {
  if (!existsSync(dir) || themeFiles.length >= maxFiles) return;
  for (const entry of readdirSync(dir).sort()) {
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      if (!["node_modules", "dist", "build", ".next"].includes(entry)) walkForCss(path);
      continue;
    }
    const ext = extname(entry);
    if ([".css", ".scss", ".sass"].includes(ext)) {
      const rel = relative(root, path);
      if (!themeFiles.includes(rel)) themeFiles.push(rel);
    }
    if (themeFiles.length >= maxFiles) return;
  }
}

for (const dir of ["src", "app", "styles", "components"]) walkForCss(join(root, dir));

const packageJson = join(root, "package.json");
const pkg = existsSync(packageJson) ? JSON.parse(readFileSync(packageJson, "utf8")) : {};
const deps = { ...pkg.dependencies, ...pkg.devDependencies };

const result = {
  root,
  stylingLibraries: Object.keys(deps || {})
    .filter((name) =>
      ["tailwindcss", "@mui/material", "@chakra-ui/react", "styled-components"].includes(name) ||
      name.startsWith("@emotion/")
    )
    .sort(),
  themeFiles,
  truncated: themeFiles.length >= maxFiles,
};

console.log(JSON.stringify(result, null, 2));

