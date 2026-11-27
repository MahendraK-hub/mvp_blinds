/**
 * The only module pages import content from. Swap these functions for CMS
 * queries (e.g. Sanity GROQ) later; the return shapes stay the same.
 */
import { categories, motorized, products, swatchSets } from "./catalog";
import { countries, locations } from "./locations";
import { projects, reviews, team } from "./site";
import type { CategorySlug, Country, CountryCode, Location, Product } from "./types";

export * from "./types";
export { motorized, swatchSets };

/** Slugs a city can never use, because they're country-level routes. */
export const RESERVED_SLUGS = new Set([
  "blinds", "shades", "shutters", "curtains", "motorized", "gallery", "book",
  "about", "faq", "warranty", "privacy", "contact", "locations",
]);

export const getCountries = () => countries.filter((c) => c.status === "live");
export const getCountry = (code: string) => getCountries().find((c) => c.code === code);

export const getLocations = (cc?: string) =>
  locations.filter((l) => l.status === "live" && (!cc || l.country === cc));
export const getLocation = (cc: string, slug: string) =>
  getLocations(cc).find((l) => l.slug === slug && !RESERVED_SLUGS.has(slug));
export const getLocationById = (id: string) => locations.find((l) => l.id === id);

export const getCategories = () => categories;
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

function localise(country: Country, p: Product): Product | null {
  const o = country.productOverrides?.[`${p.category}/${p.slug}`];
  if (o?.hidden) return null;
  return o?.name ? { ...p, name: o.name } : p;
}

export function getProducts(cc: CountryCode, category?: CategorySlug) {
  const country = getCountry(cc);
  if (!country) return [];
  return products
    .filter((p) => !category || p.category === category)
    .map((p) => localise(country, p))
    .filter((p): p is Product => p !== null);
}

export const getProduct = (cc: CountryCode, category: string, slug: string) =>
  getProducts(cc).find((p) => p.category === category && p.slug === slug);

export const getMotorizable = (cc: CountryCode) =>
  getProducts(cc).filter((p) => p.operations.includes("motorized"));

export function getReviews(locationId?: string) {
  const local = locationId ? reviews.filter((r) => r.locationId === locationId) : [];
  return local.length ? local : reviews;
}

export function getReviewsForCountry(cc: string) {
  const ids = new Set(getLocations(cc).map((l) => l.id));
  const local = reviews.filter((r) => ids.has(r.locationId));
  return [...local, ...reviews.filter((r) => !ids.has(r.locationId))];
}

export const getTeam = (locationId?: string) =>
  locationId ? team.filter((t) => t.locationIds.includes(locationId)) : team;

export function getProjects(filter: { category?: string; product?: string; locationId?: string } = {}) {
  return projects.filter(
    (p) =>
      (!filter.category || p.category === filter.category) &&
      (!filter.product || p.product === filter.product) &&
      (!filter.locationId || p.locationId === filter.locationId),
  );
}

export const allLocations = (): Location[] => getLocations();
