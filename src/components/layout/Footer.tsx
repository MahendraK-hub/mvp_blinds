"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { useLocation } from "@/components/location/LocationProvider";
import { DAY_NAMES, formatTime } from "@/lib/location";
import { Wordmark } from "./Wordmark";
import type { MenuColumn } from "./Header";

export function Footer({ menu }: { menu: MenuColumn[] }) {
  const { base, contactCity: loc } = useLocation();
  const hours = [1, 2, 3, 4, 5, 6, 0].map((d) => ({ d, h: loc.hours[d] }));

  return (
    <footer className="dark-surface bg-night pb-28 text-linen/80 lg:pb-0">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <Wordmark stacked tone="light" />
          <p className="mt-5 max-w-xs text-sm">Made-to-measure window treatments. Free consultation, measure and fitting — and the best competitive price available for your windows.</p>
          <a
            href={loc.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm ring-1 ring-white/10 hover:bg-white/10"
          >
            <Star className="size-4 fill-brass text-brass" aria-hidden /> 4.9 on Google
          </a>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm md:col-span-4">
          <div>
            <p className="mb-3 font-medium text-linen">Products</p>
            <ul className="space-y-2">
              {menu.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} className="hover:text-linen">{m.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-medium text-linen">Company</p>
            <ul className="space-y-2">
              <li><Link href={`${base}/about`} className="hover:text-linen">About</Link></li>
              <li><Link href={`${base}/gallery`} className="hover:text-linen">Gallery</Link></li>
              <li><Link href={`${base}/${loc.slug}/contact`} className="hover:text-linen">Contact</Link></li>
              <li><Link href="/locations" className="hover:text-linen">Other locations</Link></li>
            </ul>
          </div>
        </div>

        <div className="text-sm md:col-span-4">
          <p className="mb-3 font-medium text-linen">MVP {loc.name}</p>
          <address className="not-italic">
            {loc.address.line1}, {loc.address.line2} {loc.address.postcode}
            <br />
            <a href={`tel:${loc.phone.e164}`} className="hover:text-linen">{loc.phone.display}</a> ·{" "}
            <a href={`mailto:${loc.email}`} className="hover:text-linen">{loc.email}</a>
          </address>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 text-xs">
            {hours.map(({ d, h }) => (
              <div key={d} className="contents">
                <dt>{DAY_NAMES[d].slice(0, 3)}</dt>
                <dd>{h ? `${formatTime(h[0], loc)} – ${formatTime(h[1], loc)}` : "Closed"}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs">Serving {loc.serviceAreas.map((a) => a.name).join(" · ")}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between">
          <p>© 2026 MVP Window Studio</p>
          <Link href="/locations" className="hover:text-linen">Change country or city</Link>
        </div>
      </div>
    </footer>
  );
}
