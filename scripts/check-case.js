// Finds imports whose letter-case does not match the real file name (breaks on Linux/Netlify, passes on Windows).
const fs = require("fs");
const path = require("path");
const root = process.cwd();
const exts = ["", ".ts", ".tsx", ".js", ".json", ".css", "/index.ts", "/index.tsx"];
const bad = [];

function exactExists(p) {
  const parts = path.relative(root, p).split(path.sep);
  let cur = root;
  for (const part of parts) {
    if (!fs.existsSync(cur) || !fs.statSync(cur).isDirectory()) return false;
    if (!fs.readdirSync(cur).includes(part)) return false;
    cur = path.join(cur, part);
  }
  return true;
}

function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    if (["node_modules", ".next", ".git", "scripts"].includes(f)) continue;
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|jsx?)$/.test(f)) check(p);
  }
}

function check(file) {
  const src = fs.readFileSync(file, "utf8");
  for (const m of src.matchAll(/(?:from|import)\s*\(?\s*["']([^"']+)["']/g)) {
    let spec = m[1];
    let base;
    if (spec.startsWith("@/")) base = path.join(root, spec.slice(2));
    else if (spec.startsWith(".")) base = path.resolve(path.dirname(file), spec);
    else continue;
    if (!exts.some((e) => exactExists(base + e))) bad.push(`${path.relative(root, file)} -> ${spec}`);
  }
}

walk(root);
console.log(bad.length ? "CASE/MISSING IMPORTS:\n" + bad.join("\n") : "all imports resolve with exact case");
