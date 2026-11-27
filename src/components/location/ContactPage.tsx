import Link from "next/link";
import { CalendarCheck, MapPin, Package } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { PricePromise } from "@/components/ui/PricePromise";
import { Reveal } from "@/components/ui/Reveal";
import type { Country, Location } from "@/lib/content/types";
import { ContactCard, PostcodeCheck } from "./CityParts";
import { CitySync } from "./CitySync";
import { ContactForm } from "./ContactForm";
import { LocalBusinessJsonLd } from "./CityLanding";

export function ContactPage({ location, country }: { location: Location; country: Country }) {
  const base = `/${country.code}`;
  const mapQuery = encodeURIComponent(`${location.address.line1}, ${location.address.line2} ${location.address.postcode}`);
  const quick = [
    { label: "Book consultation", href: `${base}/${location.slug}/book`, icon: CalendarCheck },
    { label: "Order free samples", href: `${base}/book?samples=1`, icon: Package },
    { label: "Not your city? Change location", href: "/locations", icon: MapPin },
  ];
  return (
    <>
      <CitySync location={location} />
      <LocalBusinessJsonLd location={location} />
      <section className="container-site pt-24 pb-16 md:pt-32">
        <Reveal>
          <h1 className="text-h1">Talk to MVP {location.name}</h1>
          <p className="mt-3 text-lg text-stone">We reply within one working day — usually much sooner.</p>
          <PricePromise className="mt-4" />
        </Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ContactForm locationId={location.id} />
          </Reveal>
          <Reveal delay={0.06} className="space-y-6 lg:col-span-5">
            <ContactCard location={location} />
            <ul className="grid gap-2">
              {quick.map((q) => (
                <li key={q.label}>
                  <Link href={q.href} className="flex h-12 items-center gap-3 rounded-xl px-3 text-[15px] font-medium hover:bg-paper">
                    <q.icon className="size-4 text-olive" aria-hidden /> {q.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="container-site pb-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-[1.75rem] lg:col-span-7"
            aria-label="Open map in Google Maps"
          >
            {/* TODO(map): replace with an embedded map (Google Maps Embed or Mapbox static) once an API key exists. */}
            <Media slot={`cities/${location.slug}-showroom`} alt={`MVP ${location.name} showroom`} className="aspect-[3/2]" sizes="60vw" />
            <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-medium shadow-sm">
              <MapPin className="size-4 text-olive" aria-hidden /> Open in Maps
            </span>
          </a>
          <div className="lg:col-span-5">
            <h2 className="text-h2">Service areas</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {location.serviceAreas.map((a) => (
                <li key={a.name} className="rounded-full bg-paper px-4 py-2 text-[15px] ring-1 ring-sand">{a.name}</li>
              ))}
            </ul>
            <div className="mt-8">
              <PostcodeCheck country={country} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
