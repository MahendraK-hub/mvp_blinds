import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryExplorer, ProductGrid } from "@/components/catalog/CategoryExplorer";
import { CompareTable, PageHero, SwatchTeaser } from "@/components/catalog/CategoryParts";
import { CurtainExtras } from "@/components/catalog/CurtainExtras";
import { CityLanding } from "@/components/location/CityLanding";
import { CtaBand, FaqSection, GalleryStrip, SectionHeading } from "@/components/ui/Sections";
import { getCategories, getCategory, getCountries, getCountry, getLocation, getLocations, getProducts, getProjects } from "@/lib/content";
import type { CountryCode } from "@/lib/content/types";

/** Prerendered per URL; see the note in the [cc] layout. */
export const instant = false;

export function generateStaticParams() {
  return getCountries().flatMap((c) => [
    ...getCategories().map((cat) => ({ cc: c.code, slug: cat.slug })),
    ...getLocations(c.code).map((l) => ({ cc: c.code, slug: l.slug })),
  ]);
}

export async function generateMetadata({ params }: PageProps<"/[cc]/[slug]">): Promise<Metadata> {
  const { cc, slug } = await params;
  const category = getCategory(slug);
  if (category) {
    return {
      title: `${category.name} — made to measure`,
      description: `${category.tagline} Custom ${category.name.toLowerCase()} with a free in-home consultation.`,
      alternates: {
        canonical: `/${cc}/${slug}`,
        languages: Object.fromEntries(getCountries().map((c) => [c.locale, `/${c.code}/${slug}`])),
      },
    };
  }
  const location = getLocation(cc, slug);
  if (location) return { title: location.seo.title, description: location.seo.description, alternates: { canonical: `/${cc}/${slug}` } };
  return {};
}

export default async function SlugPage({ params }: PageProps<"/[cc]/[slug]">) {
  const { cc, slug } = await params;
  const country = getCountry(cc);
  if (!country) notFound();

  const location = getLocation(cc, slug);
  if (location) return <CityLanding location={location} country={country} />;

  const category = getCategory(slug);
  if (!category) notFound();

  const base = `/${cc}`;
  const products = getProducts(cc as CountryCode, category.slug);
  const set = products[0]?.swatchSet ?? "fabric";

  return (
    <>
      <PageHero
        eyebrow={category.name}
        title={category.tagline}
        sub={`${products.length} styles, all made to measure and fitted by our team.`}
        slot={category.heroSlot}
        mobileSlot={category.heroMobileSlot}
        cta={{ label: "Book free consultation", href: `${base}/book?product=${category.slug}` }}
      />
      <section className="container-site section-y">
        <SectionHeading title={`Explore ${category.name.toLowerCase()}`} />
        <Suspense fallback={<ProductGrid products={products} country={country} />}>
          <CategoryExplorer products={products} country={country} />
        </Suspense>
      </section>
      {category.slug === "curtains" && <CurtainExtras shadesHref={`${base}/shades/roller`} />}
      <CompareTable products={products} country={country} />
      <SwatchTeaser set={set} country={country} bookHref={`${base}/book?product=${category.slug}&samples=1`} />
      <GalleryStrip projects={getProjects({ category: category.slug })} base={base} href={`${base}/gallery?category=${category.slug}`} />
      <FaqSection items={category.faq} />
      <CtaBand base={base} href={`${base}/book?product=${category.slug}`} />
    </>
  );
}
