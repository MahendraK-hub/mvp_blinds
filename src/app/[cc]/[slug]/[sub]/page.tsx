import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/catalog/ProductDetail";
import { RelatedRail } from "@/components/catalog/CategoryParts";
import { ContactPage } from "@/components/location/ContactPage";
import { BookingPage } from "@/components/booking/BookingPage";
import { CtaBand, GalleryStrip } from "@/components/ui/Sections";
import { getCountries, getCountry, getLocation, getLocations, getProduct, getProducts, getProjects, swatchSets } from "@/lib/content";
import type { CountryCode } from "@/lib/content/types";

/** Prerendered per URL; see the note in the [cc] layout. */
export const instant = false;

const CITY_PAGES = ["contact", "book"] as const;

export function generateStaticParams() {
  return getCountries().flatMap((c) => [
    ...getProducts(c.code).map((p) => ({ cc: c.code, slug: p.category, sub: p.slug })),
    ...getLocations(c.code).flatMap((l) => CITY_PAGES.map((sub) => ({ cc: c.code, slug: l.slug, sub }))),
  ]);
}

export async function generateMetadata({ params }: PageProps<"/[cc]/[slug]/[sub]">): Promise<Metadata> {
  const { cc, slug, sub } = await params;
  const location = getLocation(cc, slug);
  if (location) {
    return {
      title: sub === "book" ? `Book a free consultation in ${location.name}` : `Contact MVP ${location.name}`,
      robots: sub === "book" ? { index: false } : undefined,
    };
  }
  const product = getProduct(cc as CountryCode, slug, sub);
  if (!product) return {};
  return {
    title: product.name,
    description: product.pitch,
    alternates: {
      canonical: `/${cc}/${slug}/${sub}`,
      languages: Object.fromEntries(getCountries().map((c) => [c.locale, `/${c.code}/${slug}/${sub}`])),
    },
  };
}

export default async function SubPage({ params }: PageProps<"/[cc]/[slug]/[sub]">) {
  const { cc, slug, sub } = await params;
  const country = getCountry(cc);
  if (!country) notFound();

  const location = getLocation(cc, slug);
  if (location) {
    if (sub === "contact") return <ContactPage location={location} country={country} />;
    if (sub === "book") return <BookingPage country={country} presetCityId={location.id} />;
    notFound();
  }

  const product = getProduct(country.code, slug, sub);
  if (!product) notFound();

  const related = [
    ...getProducts(country.code, product.category).filter((p) => p.slug !== product.slug),
    ...getProducts(country.code).filter((p) => p.category !== product.category && p.rooms.some((r) => product.rooms.includes(r))).slice(0, 3),
  ].slice(0, 6);
  const base = `/${cc}`;

  return (
    <>
      <ProductDetail product={product} swatches={swatchSets[product.swatchSet]} country={country} />
      <GalleryStrip
        projects={getProjects({ product: product.slug, category: product.category }).concat(getProjects({ category: product.category }))
          .filter((p, i, arr) => arr.findIndex((x) => x.id === p.id) === i)}
        base={base}
        href={`${base}/gallery?category=${product.category}`}
      />
      <RelatedRail products={related} country={country} />
      <CtaBand base={base} href={`${base}/book?product=${product.category}/${product.slug}`} />
    </>
  );
}
