import type { MetadataRoute } from "next";
import { getCategories, getCountries, getLocations, getProducts } from "@/lib/content";

const SITE = "https://mvpwindowstudio.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return getCountries().flatMap((c) => {
    const base = `${SITE}/${c.code}`;
    return [
      base,
      `${base}/motorized`,
      `${base}/gallery`,
      `${base}/about`,
      `${base}/book`,
      ...getCategories().map((cat) => `${base}/${cat.slug}`),
      ...getProducts(c.code).map((p) => `${base}/${p.category}/${p.slug}`),
      ...getLocations(c.code).flatMap((l) => [`${base}/${l.slug}`, `${base}/${l.slug}/contact`]),
    ].map((url) => ({ url }));
  });
}
