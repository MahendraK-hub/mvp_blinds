import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Media, ResponsiveMedia } from "@/components/ui/Media";
import { PricePromise } from "@/components/ui/PricePromise";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand, FaqSection, GalleryStrip, ReviewsSection, SectionHeading } from "@/components/ui/Sections";
import { categories, motorized } from "@/lib/content/catalog";
import { getProjects, getReviews, getTeam } from "@/lib/content";
import { homeFaq } from "@/lib/content/site";
import type { Country, Location } from "@/lib/content/types";
import { ContactCard, PostcodeCheck } from "./CityParts";
import { CitySync } from "./CitySync";

export function LocalBusinessJsonLd({ location }: { location: Location }) {
  const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: `MVP Window Studio ${location.name}`,
    telephone: location.phone.e164,
    email: location.email,
    url: `https://mvpwindowstudio.com/${location.country}/${location.slug}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address.line1,
      addressLocality: location.name,
      postalCode: location.address.postcode,
      addressCountry: location.country === "uk" ? "GB" : location.country.toUpperCase(),
    },
    geo: { "@type": "GeoCoordinates", latitude: location.geo.lat, longitude: location.geo.lng },
    openingHours: location.hours.map((h, i) => (h ? `${days[i]} ${h[0]}-${h[1]}` : null)).filter(Boolean),
    areaServed: location.serviceAreas.map((a) => a.name),
    sameAs: [location.googleBusinessUrl],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function CityLanding({ location, country }: { location: Location; country: Country }) {
  const base = `/${country.code}`;
  const book = `${base}/${location.slug}/book`;
  const projects = getProjects({ locationId: location.id });
  const team = getTeam(location.id);
  const cards = [
    ...categories.map((c) => ({ name: c.name, slot: c.cardSlot, href: `${base}/${c.slug}` })),
    { name: motorized.name, slot: motorized.cardSlot, href: `${base}/motorized` },
  ];

  return (
    <>
      <CitySync location={location} />
      <LocalBusinessJsonLd location={location} />
      <section className="container-site pt-24 md:pt-32">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <p className="mb-4 text-sm font-medium tracking-wide text-olive uppercase">MVP {location.name}</p>
            <h1 className="text-h1 max-w-[16ch]">Blinds, Shades &amp; Shutters in {location.name}</h1>
            <p className="mt-4 max-w-xl text-lg text-stone">{location.intro}</p>
            <PricePromise className="mt-4" />
            <ButtonLink href={book} size="lg" className="mt-7">Book free consultation</ButtonLink>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-5">
            <ContactCard location={location} />
          </Reveal>
        </div>
        <Reveal delay={0.1} className="mt-10">
          <ResponsiveMedia slot={location.heroSlot} mobileSlot={location.heroMobileSlot} className="aspect-[4/5] rounded-[1.75rem] md:aspect-[16/7]" priority alt={`A home in ${location.name}`} />
        </Reveal>
      </section>

      <section className="container-site section-y grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <h2 className="text-h2">Where we fit</h2>
          <div className="mt-6">
            <PostcodeCheck country={country} />
          </div>
        </Reveal>
        <Reveal delay={0.05} className="md:col-span-7">
          <ul className="flex flex-wrap gap-2">
            {location.serviceAreas.map((a) => (
              <li key={a.name} className="rounded-full bg-paper px-4 py-2 text-[15px] ring-1 ring-sand">{a.name}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <GalleryStrip projects={projects} base={base} title={`Recent work in ${location.name}`} />
      <ReviewsSection reviews={getReviews(location.id)} googleUrl={location.googleBusinessUrl} />

      {team.length > 0 && (
        <section className="container-site pb-16">
          <SectionHeading title="Your local team" />
          <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {team.map((m) => (
              <Reveal as="li" key={m.id}>
                <Media slot={m.photoSlot} alt={m.name} className="aspect-[4/5] rounded-[var(--radius-card)]" sizes="25vw" />
                <p className="mt-3 font-semibold">{m.name}</p>
                <p className="text-sm text-stone">{m.role}</p>
              </Reveal>
            ))}
          </ul>
        </section>
      )}

      <section className="container-site section-y">
        <SectionHeading title="What we make" />
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {cards.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="group relative block overflow-hidden rounded-[var(--radius-card)]">
                <Media slot={c.slot} alt={c.name} className="aspect-[4/5]" hideLabel sizes="20vw" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 font-semibold text-white">
                  {c.name} <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <FaqSection items={homeFaq.slice(0, 4)} />
      <CtaBand base={base} href={book} title={`See it in your ${location.name} home. Free.`} />
    </>
  );
}
