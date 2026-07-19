#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(process.argv[2] || process.cwd());

function has(file) {
  return existsSync(join(root, file));
}

function readJson(file) {
  const path = join(root, file);
  if (!existsSync(path)) return null;
  return JSON.parse(readFileSync(path, "utf8"));
}

function listDirs(dir) {
  const path = join(root, dir);
  if (!existsSync(path)) return [];
  return readdirSync(path)
    .filter((entry) => statSync(join(path, entry)).isDirectory())
    .sort();
}

const pkg = readJson("package.json");
const dependencies = {
  ...pkg?.dependencies,
  ...pkg?.devDependencies,
};

const framework =
  has("next.config.js") || has("next.config.mjs") || has("next.config.ts")
    ? "next"
    : has("vite.config.js") || has("vite.config.mjs") || has("vite.config.ts")
      ? "vite"
      : dependencies.react
        ? "react"
        : "unknown";

const packageManager = has("pnpm-lock.yaml")
  ? "pnpm"
  : has("yarn.lock")
    ? "yarn"
    : has("package-lock.json")
      ? "npm"
      : has("bun.lockb")
        ? "bun"
        : "unknown";

const result = {
  root,
  framework,
  packageManager,
  scripts: pkg?.scripts || {},
  dependencies: Object.keys(dependencies || {}).sort(),
  topLevelDirectories: listDirs("."),
  sourceDirectories: ["src", "app", "pages", "components", "packages", "apps"].filter(has),
  instructions: ["AGENTS.md", "README.md"].filter(has),
};

console.log(JSON.stringify(result, null, 2));

