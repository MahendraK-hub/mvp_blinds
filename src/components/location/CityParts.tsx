"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, XCircle } from "lucide-react";
import type { Country, Location } from "@/lib/content/types";
import { looksComplete, matchPostcode, openState, waLink } from "@/lib/location";
import { cn } from "@/lib/cn";
import { useLocation } from "./LocationProvider";

export function OpenNow({ location, className }: { location: Location; className?: string }) {
  const [state, setState] = useState<ReturnType<typeof openState> | null>(null);
  useEffect(() => {
    const tick = () => setState(openState(location));
    tick();
    const t = setInterval(tick, 60_000);
    return () => clearInterval(t);
  }, [location]);
  return (
    <span className={cn("inline-flex items-center gap-2 text-sm", className)}>
      <span className={cn("size-2 rounded-full", state?.open ? "bg-success" : "bg-stone/50")} aria-hidden />
      {state?.label ?? "Opening hours below"}
    </span>
  );
}

export function ContactCard({ location }: { location: Location }) {
  const row = "flex min-h-12 items-center gap-3 rounded-xl px-3 hover:bg-linen";
  return (
    <div className="rounded-[var(--radius-card)] bg-paper p-3 ring-1 ring-sand">
      <div className="px-3 pt-3 pb-2">
        <p className="text-lg font-semibold">MVP {location.name}</p>
        <OpenNow location={location} className="mt-1 text-stone" />
      </div>
      <a href={`tel:${location.phone.e164}`} className={row}>
        <Phone className="size-4 text-olive" aria-hidden /> {location.phone.display}
      </a>
      <a href={waLink(location.whatsapp)} target="_blank" rel="noopener noreferrer" className={row}>
        <MessageCircle className="size-4 text-olive" aria-hidden /> WhatsApp us
      </a>
      <a href={`mailto:${location.email}`} className={row}>
        <Mail className="size-4 text-olive" aria-hidden /> {location.email}
      </a>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location.address.line1}, ${location.address.line2} ${location.address.postcode}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={row}
      >
        <MapPin className="size-4 text-olive" aria-hidden />
        {location.address.line1}, {location.address.line2} {location.address.postcode}
      </a>
      <div className={cn(row, "hover:bg-transparent")}>
        <Clock className="size-4 text-olive" aria-hidden />
        <span className="text-sm text-stone">Visits 7 days a week by appointment</span>
      </div>
    </div>
  );
}

export function PostcodeCheck({ country }: { country: Country }) {
  const { allLocations } = useLocation();
  const [value, setValue] = useState("");
  const candidates = allLocations.filter((l) => l.country === country.code);
  const match = value ? matchPostcode(value, candidates) : null;
  const complete = looksComplete(value, country);

  return (
    <div>
      <label className="block max-w-sm">
        <span className="mb-2 block text-sm font-medium">Check my {country.postcodeLabel.toLowerCase()}</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={`e.g. ${country.postcodePlaceholder}`}
          inputMode={country.code === "uk" ? "text" : "numeric"}
          autoComplete="postal-code"
          className="h-12 w-full rounded-xl bg-paper px-4 ring-1 ring-sand outline-none focus:ring-2 focus:ring-olive"
        />
      </label>
      <p className="mt-3 min-h-6 text-[15px]" role="status" aria-live="polite">
        {match ? (
          <span className="inline-flex items-center gap-2 text-success">
            <CheckCircle2 className="size-4" aria-hidden /> Yes — {match.area} is covered by MVP {match.location.name}.
          </span>
        ) : complete ? (
          <span className="inline-flex items-center gap-2 text-error">
            <XCircle className="size-4" aria-hidden /> Not in our area yet — book anyway and we’ll add you to the waitlist.
          </span>
        ) : null}
      </p>
    </div>
  );
}
