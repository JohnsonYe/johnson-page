import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["src", "public", "index.html", "README.md", "dist", ".github"];
const skip = new Set(["node_modules", ".git"]);
const em = "\u2014";
const en = "\u2013";
const hits = [];

function walk(path) {
  const stats = statSync(path, { throwIfNoEntry: false });
  if (!stats) return;
  if (stats.isDirectory()) {
    for (const name of readdirSync(path)) {
      if (skip.has(name)) continue;
      walk(join(path, name));
    }
    return;
  }
  if (!/\.(html|css|js|ts|tsx|mjs|json|md|txt|svg|xml|yml|yaml)$/i.test(path) && path !== "index.html" && path !== "README.md") {
    return;
  }
  const text = readFileSync(path, "utf8");
  if (text.includes(em) || text.includes(en)) {
    hits.push(path);
  }
}

for (const root of roots) walk(root);

if (hits.length > 0) {
  console.error("Found em dash or en dash in:");
  for (const hit of hits) console.error(`  ${hit}`);
  process.exit(1);
}

console.log("No em dashes or en dashes found.");
