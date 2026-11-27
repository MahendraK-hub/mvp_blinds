import { notFound } from "next/navigation";
import { Header, type MenuColumn } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { LocationProvider } from "@/components/location/LocationProvider";
import { allLocations, getCategories, getCountries, getCountry, getMotorizable, getProducts } from "@/lib/content";
import type { CountryCode } from "@/lib/content/types";

/**
 * Every country/category/product/city URL is prerendered from generateStaticParams,
 * so navigations wait on a static payload rather than streaming a URL-agnostic shell.
 */
export const instant = false;

export function generateStaticParams() {
  return getCountries().map((c) => ({ cc: c.code }));
}

export default async function CountryLayout({ children, params }: LayoutProps<"/[cc]">) {
  const { cc } = await params;
  const country = getCountry(cc);
  if (!country) notFound();

  const base = `/${country.code}`;
  const menu: MenuColumn[] = [
    ...getCategories().map((c) => ({
      name: c.name,
      href: `${base}/${c.slug}`,
      items: getProducts(country.code as CountryCode, c.slug).map((p) => ({
        name: p.name,
        href: `${base}/${p.category}/${p.slug}`,
        slot: `products/${p.category}-${p.slug}-card`,
      })),
    })),
    {
      name: "Motorized",
      href: `${base}/motorized`,
      items: getMotorizable(country.code)
        .filter((p) => ["roller", "honeycomb", "wood", "blackout"].includes(p.slug))
        .slice(0, 4)
        .map((p) => ({ name: `Smart ${p.name.toLowerCase()}`, href: `${base}/${p.category}/${p.slug}`, slot: `products/${p.category}-${p.slug}-card` })),
    },
  ];

  return (
    <LocationProvider country={country} allLocations={allLocations()}>
      <Header menu={menu} />
      <main id="main" lang={country.locale}>{children}</main>
      <Footer menu={menu} />
      <MobileBar />
    </LocationProvider>
  );
}
