"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, LocateFixed, MapPin, Search } from "lucide-react";
import { getCountries } from "@/lib/content";
import type { Location } from "@/lib/content/types";
import { distanceKm, matchPostcode } from "@/lib/location";
import { cn } from "@/lib/cn";
import { useLocation } from "./LocationProvider";

export function LocationList({ onPick }: { onPick?: () => void }) {
  const { allLocations, city, choose } = useLocation();
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const countries = getCountries();

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return allLocations;
    const byPost = matchPostcode(t, allLocations);
    if (byPost) return [byPost.location];
    return allLocations.filter((l) => {
      const c = countries.find((x) => x.code === l.country);
      return [l.name, l.region, c?.name ?? "", ...l.serviceAreas.map((a) => a.name)].some((s) =>
        s.toLowerCase().includes(t),
      );
    });
  }, [q, allLocations, countries]);

  const pick = (l: Location) => {
    choose(l);
    onPick?.();
  };

  const locate = () => {
    if (!("geolocation" in navigator)) return setMsg("Location isn’t available in this browser.");
    setMsg("Finding you…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const me = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const nearest = [...allLocations].sort((a, b) => distanceKm(me, a.geo) - distanceKm(me, b.geo))[0];
        if (nearest && distanceKm(me, nearest.geo) < 120) {
          setMsg(null);
          pick(nearest);
        } else {
          setMsg(`We’re not in your area yet. Nearest studio: ${nearest?.name}.`);
        }
      },
      () => setMsg("Couldn’t get your location. Try a city or postcode."),
      { timeout: 8000 },
    );
  };

  return (
    <div className="space-y-3">
      <label className="relative block">
        <span className="sr-only">City or postcode</span>
        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone" aria-hidden />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="City or postcode"
          className="h-11 w-full rounded-xl bg-linen pr-3 pl-10 text-[15px] ring-1 ring-sand outline-none placeholder:text-stone focus:ring-2 focus:ring-olive"
        />
      </label>
      <button
        type="button"
        onClick={locate}
        className="flex h-11 w-full items-center gap-2 rounded-xl px-3 text-[15px] font-medium text-olive hover:bg-linen"
      >
        <LocateFixed className="size-4" aria-hidden /> Use my location
      </button>
      {msg && <p className="px-3 text-sm text-stone" role="status">{msg}</p>}
      <div className="max-h-72 space-y-3 overflow-auto">
        {countries.map((c) => {
          const list = results.filter((l) => l.country === c.code);
          if (!list.length) return null;
          return (
            <div key={c.code}>
              <p className="px-3 pb-1 text-xs font-medium tracking-wide text-stone uppercase">{c.name}</p>
              {list.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => pick(l)}
                  className="flex h-11 w-full items-center justify-between rounded-xl px-3 text-left text-[15px] hover:bg-linen"
                >
                  <span>
                    {l.name} <span className="text-stone">· {l.region}</span>
                  </span>
                  {city?.id === l.id && <Check className="size-4 text-olive" aria-label="Selected" />}
                </button>
              ))}
            </div>
          );
        })}
        {!results.length && <p className="px-3 text-sm text-stone">No studio there yet. Try another city.</p>}
      </div>
    </div>
  );
}

export function LocationPill({ className }: { className?: string }) {
  const { city, country } = useLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium ring-1 ring-sand hover:bg-white/70"
      >
        <MapPin className="size-4 text-olive" aria-hidden />
        <span>{city?.name ?? country.name}</span>
        <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} aria-hidden />
        <span className="sr-only">— change location</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 z-50 mt-2 w-80 origin-top-right rounded-2xl bg-paper p-3 shadow-[0_24px_60px_-20px_rgba(28,27,25,0.35)] ring-1 ring-sand"
          >
            <LocationList onPick={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
