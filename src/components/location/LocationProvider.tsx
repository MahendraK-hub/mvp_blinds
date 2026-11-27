"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Country, Location } from "@/lib/content/types";
import { LOCATION_COOKIE } from "@/lib/location";

interface LocationCtx {
  country: Country;
  /** Live cities in this country. */
  cities: Location[];
  /** City the visitor chose (or the only city in the country). */
  city: Location | null;
  /** City whose phone/WhatsApp we show when none is chosen yet. */
  contactCity: Location;
  allLocations: Location[];
  base: string;
  choose: (loc: Location) => void;
}

const Ctx = createContext<LocationCtx | null>(null);
const EVENT = "mvp-loc-change";

function readCookie() {
  const m = document.cookie.match(new RegExp(`(?:^|; )${LOCATION_COOKIE}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : "";
}

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};

export function saveLocation(loc: Location) {
  const value = `${loc.country}/${loc.slug}`;
  document.cookie = `${LOCATION_COOKIE}=${encodeURIComponent(value)}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
  try {
    localStorage.setItem(LOCATION_COOKIE, value);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

/** Maps the current path onto another country/city, keeping the page type. */
function pathFor(pathname: string, from: Location | null, to: Location, cities: Location[]) {
  const parts = pathname.split("/").filter(Boolean);
  const rest = parts.slice(1);
  if (rest.length && cities.some((c) => c.slug === rest[0])) rest[0] = to.slug;
  else if (from && rest[0] === from.slug) rest[0] = to.slug;
  return "/" + [to.country, ...rest].join("/");
}

export function LocationProvider({
  country,
  allLocations,
  children,
}: {
  country: Country;
  allLocations: Location[];
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const saved = useSyncExternalStore(subscribe, readCookie, () => "");
  const cities = useMemo(() => allLocations.filter((l) => l.country === country.code), [allLocations, country.code]);

  const city = useMemo(() => {
    const [cc, slug] = saved.split("/");
    const match = cc === country.code ? cities.find((c) => c.slug === slug) : undefined;
    return match ?? (cities.length === 1 ? cities[0] : null);
  }, [saved, cities, country.code]);

  const choose = useCallback(
    (loc: Location) => {
      saveLocation(loc);
      const onCityPage = cities.some((c) => pathname.split("/")[2] === c.slug);
      if (loc.country !== country.code || onCityPage) {
        router.push(pathFor(pathname, city, loc, cities));
      }
    },
    [cities, city, country.code, pathname, router],
  );

  const value = useMemo<LocationCtx>(
    () => ({
      country,
      cities,
      city,
      contactCity: city ?? cities[0],
      allLocations,
      base: `/${country.code}`,
      choose,
    }),
    [country, cities, city, allLocations, choose],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLocation() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLocation must be used inside LocationProvider");
  return v;
}
