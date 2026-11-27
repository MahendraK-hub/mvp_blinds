// Prints docs for every asset slot: `npx tsx scripts/asset-slots-md.ts > ASSET-SLOTS.md`
import { assetSlots } from "../src/lib/content/assets";

const bySection = new Map<string, typeof assetSlots>();
for (const s of assetSlots) {
  if (!bySection.has(s.section)) bySection.set(s.section, []);
  bySection.get(s.section)!.push(s);
}

const lines: string[] = [];
lines.push("# Asset slots — MVP Window Studio");
lines.push("");
lines.push(
  "Every image/video placeholder on the site, with the exact file to supply. Drop each file at `public/media/<file>` in the repo (create folders as needed), then restart `npm run dev` or rebuild — the placeholder is swapped automatically. Sizes are the ideal minimum; larger is fine (Next.js compresses and serves AVIF/WebP). Video: MP4 H.264, no audio, 8–15s seamless loop; the matching `.jpg` still is used as its poster and for reduced-motion visitors.",
);
lines.push("");
lines.push(`**Total slots: ${assetSlots.length}**`);
lines.push("");
for (const [section, list] of bySection) {
  lines.push(`## ${section} (${list.length})`);
  lines.push("");
  lines.push("| File (`public/media/…`) | Size (px) | Type | What to shoot |");
  lines.push("|---|---|---|---|");
  for (const s of list) lines.push(`| \`${s.file}\` | ${s.width}×${s.height} | ${s.kind} | ${s.note} |`);
  lines.push("");
}
process.stdout.write(lines.join("\n"));
