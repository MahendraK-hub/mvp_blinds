// Lists files in public/media so <Media> knows which slots have real assets.
import { readdirSync, statSync, writeFileSync, mkdirSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(process.cwd(), "public", "media");
const out = join(process.cwd(), "src", "lib", "content", "media-manifest.json");

function walk(dir) {
  let files = [];
  let entries = [];
  try {
    entries = readdirSync(dir);
  } catch {
    return files;
  }
  for (const name of entries) {
    if (name.startsWith(".")) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) files = files.concat(walk(full));
    else files.push(relative(root, full).split("\\").join("/"));
  }
  return files;
}

mkdirSync(root, { recursive: true });
const files = walk(root).sort();
writeFileSync(out, JSON.stringify({ files }, null, 2) + "\n");
console.log(`media manifest: ${files.length} file(s) in public/media`);
