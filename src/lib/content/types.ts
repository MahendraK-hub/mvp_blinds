/**
 * Content types. These mirror the CMS document model in the site plan (§4),
 * so the local files in this folder can later be replaced by Sanity queries
 * without touching components — only `src/lib/content/index.ts` changes.
 */

export type CountryCode = "us" | "uk" | "in";
export type Units = "in" | "cm";

export interface Country {
  code: CountryCode;
  name: string;
  locale: string;
  currency: string;
  units: Units;
  postcodeLabel: string;
  postcodePlaceholder: string;
  /** Locale spelling for the one word we use most in UI copy. */
  colourWord: "color" | "colour";
  /** Keyed by `category/product`. Lets a country hide or rename products. */
  productOverrides?: Record<string, { hidden?: boolean; name?: string }>;
  status: "live" | "draft";
}

/** [open, close] in 24h "HH:MM" local time, or null when closed. */
export type DayHours = [string, string] | null;

export interface ServiceArea {
  name: string;
  /** Normalised (upper-case, no spaces) postcode prefixes covered by this area. */
  postcodes: string[];
}

export interface Location {
  id: string;
  country: CountryCode;
  slug: string;
  name: string;
  region: string;
  phone: { e164: string; display: string };
  whatsapp: string;
  email: string;
  address: { line1: string; line2: string; postcode: string };
  geo: { lat: number; lng: number };
  timeZone: string;
  /** Index 0 = Sunday. */
  hours: DayHours[];
  serviceAreas: ServiceArea[];
  booking: { calEventId: string; leadInbox: string };
  googleBusinessUrl: string;
  heroSlot: string;
  heroMobileSlot: string;
  intro: string;
  seo: { title: string; description: string };
  status: "live" | "draft";
}

export type CategorySlug = "blinds" | "shades" | "shutters" | "curtains";
export type CategoryKey = CategorySlug | "motorized";

export type LightControl = "sheer" | "filtering" | "blackout" | "adjustable";
export type Operation = "corded" | "cordless" | "wand" | "motorized";
export type Room = "living" | "bedroom" | "kitchen" | "bathroom" | "office" | "nursery";
export type Budget = 1 | 2 | 3;

export interface Swatch {
  id: string;
  name: string;
  hex: string;
}

export interface Product {
  slug: string;
  category: CategorySlug;
  name: string;
  pitch: string;
  tags: [string, string];
  light: LightControl[];
  operations: Operation[];
  rooms: Room[];
  material: string;
  budget: Budget;
  /** 1–5 ratings for the compare table. */
  compare: { light: number; privacy: number; insulation: number; moisture: number };
  maxSizeMm: { width: number; height: number };
  warrantyYears: number;
  features: { title: string; body: string }[];
  care: string;
  swatchSet: SwatchSetKey;
  mounts: ("inside" | "outside")[];
}

export type SwatchSetKey = "fabric" | "wood" | "painted";

export interface Category {
  slug: CategorySlug;
  name: string;
  short: string;
  tagline: string;
  heroSlot: string;
  heroMobileSlot: string;
  cardSlot: string;
  faq: Faq[];
}

export interface Faq {
  q: string;
  a: string;
}

export interface Review {
  id: string;
  name: string;
  suburb: string;
  locationId: string;
  rating: number;
  text: string;
  source: "google" | "site";
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  locationIds: string[];
  photoSlot: string;
}

export interface Project {
  id: string;
  title: string;
  category: CategorySlug;
  product: string;
  room: Room;
  locationId: string;
  orientation: "landscape" | "portrait";
  slot: string;
}
