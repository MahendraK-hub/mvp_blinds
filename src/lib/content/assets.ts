import { categories, curtainHardware, curtainHeadings, products, swatchSets } from "./catalog";
import { locations } from "./locations";
import { needs, partners, projects, reviews, steps, team } from "./site";

/**
 * Every image/video slot on the site. To use a real asset, drop a file at
 * `public/media/<file>` and restart `npm run dev` (or rebuild). The
 * `scripts/scan-media.mjs` step detects it and the placeholder is replaced.
 */
export interface AssetSlot {
  id: string;
  file: string;
  width: number;
  height: number;
  kind: "image" | "video" | "logo";
  section: string;
  note: string;
}

const slots: AssetSlot[] = [];
const add = (
  section: string,
  id: string,
  file: string,
  width: number,
  height: number,
  note: string,
  kind: AssetSlot["kind"] = "image",
) => slots.push({ id, file, width, height, kind, section, note });

add("Brand", "brand/og-default", "brand/og-default.jpg", 1200, 630, "Social share image");

add("Home", "home/hero-video", "home/hero.mp4", 3840, 2160, "Hero loop, 8–15s, no audio", "video");
add("Home", "home/hero", "home/hero.jpg", 3840, 2160, "Hero still / video poster");
add("Home", "home/hero-mobile", "home/hero-mobile.jpg", 1080, 1920, "Hero portrait crop for phones");

for (const c of categories) {
  add("Home categories", c.cardSlot, `${c.cardSlot}.jpg`, 2000, 2500, `${c.name} signature photo`);
}
add("Home categories", "categories/motorized-card", "categories/motorized-card.jpg", 2000, 2500, "Motorized signature photo");
add("Home categories", "categories/motorized-card-wide", "categories/motorized-card-wide.jpg", 2880, 1620, "Motorized wide bento card");

for (const n of needs) add("Shop by need", n.slot, `${n.slot}.jpg`, 1600, 1600, `${n.label} close-up`);

add("Motorized story", "motorized/hero-video", "motorized/hero.mp4", 3840, 2160, "Shades lowering at sunset (locked frame)", "video");
add("Motorized story", "motorized/hero", "motorized/hero.jpg", 3840, 2160, "Hero still / video poster");
add("Motorized story", "motorized/story-video", "motorized/story.mp4", 3840, 2160, "Shade lowering/raising, tripod, locked frame", "video");
for (const s of ["remote", "app", "voice", "schedules"]) {
  add("Motorized story", `motorized/${s}`, `motorized/${s}.jpg`, 2000, 2000, `Story still: ${s}`);
}
add("Motorized story", "motorized/battery", "motorized/battery.jpg", 1600, 1200, "Battery motor close-up");
add("Motorized story", "motorized/hardwired", "motorized/hardwired.jpg", 1600, 1200, "Hardwired install close-up");

for (const s of steps) add("How it works", s.slot, `${s.slot}.jpg`, 2000, 1500, s.title);

for (const c of categories) {
  add("Category heroes", c.heroSlot, `${c.heroSlot}.jpg`, 2880, 1620, `${c.name} wide room shot`);
  add("Category heroes", c.heroMobileSlot, `${c.heroMobileSlot}.jpg`, 1080, 1350, `${c.name} portrait crop`);
}

for (const p of products) {
  const base = `products/${p.category}-${p.slug}`;
  add("Sub-type cards", `${base}-card`, `${base}-card.jpg`, 1600, 2000, p.name);
}

for (const h of curtainHeadings) add("Curtains extras", `curtains/heading-${h.id}`, `curtains/heading-${h.id}.jpg`, 1600, 1600, `${h.name} heading close-up`);
for (const h of curtainHardware) add("Curtains extras", `curtains/hardware-${h.id}`, `curtains/hardware-${h.id}.jpg`, 1600, 1600, `${h.name} hardware`);
add("Curtains extras", "curtains/track-video", "curtains/motorized-track.mp4", 1920, 1080, "Motorized track opening", "video");

const productShots = ["room", "texture", "mechanism", "closed"];
for (const p of products) {
  const base = `products/${p.category}-${p.slug}`;
  productShots.forEach((shot, i) =>
    add("Product detail", `${base}-${i + 1}`, `${base}-${i + 1}.jpg`, 2400, 2400, `${p.name}: ${shot}`),
  );
}

for (const [set, list] of Object.entries(swatchSets)) {
  for (const s of list) add("Swatches", `swatches/${set}-${s.id}`, `swatches/${set}-${s.id}.jpg`, 800, 800, `${s.name} (${set})`);
}

for (const p of projects) {
  const portrait = p.orientation === "portrait";
  add("Gallery", p.slot, `${p.slot}.jpg`, portrait ? 1600 : 2400, portrait ? 2400 : 1600, p.title);
}

for (const r of reviews) add("Reviews", `reviews/${r.id}`, `reviews/${r.id}.jpg`, 400, 400, `Optional photo: ${r.name}`);

for (const p of partners) add("Brand partners", `partners/${p}`, `partners/${p}.svg`, 320, 120, "Manufacturer logo (transparent)", "logo");

add("About", "about/founder", "about/founder.jpg", 1600, 2000, "Founder portrait");
for (const m of team.filter((t) => t.id !== "founder")) add("About", m.photoSlot, `${m.photoSlot}.jpg`, 800, 1000, `Headshot: ${m.name}`);
for (const i of [1, 2, 3]) add("About", `about/showroom-${i}`, `about/showroom-${i}.jpg`, 2000, 1333, "Showroom / van");

add("Booking", "book/consultant", "book/consultant.jpg", 1600, 2000, "Consultant at a customer’s window");

for (const l of locations) {
  add(`City: ${l.name}`, l.heroSlot, `${l.heroSlot}.jpg`, 2880, 1620, `${l.name} local hero`);
  add(`City: ${l.name}`, l.heroMobileSlot, `${l.heroMobileSlot}.jpg`, 1080, 1350, `${l.name} hero portrait crop`);
  add(`City: ${l.name}`, `cities/${l.slug}-showroom`, `cities/${l.slug}-showroom.jpg`, 2000, 1333, `${l.name} showroom exterior (contact page)`);
}

export const assetSlots = slots;
export const assetById = new Map(slots.map((s) => [s.id, s]));
