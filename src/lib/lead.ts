import type { CountryCode, Units } from "./content/types";

/** Lead payload shape from the site plan (§4, "Booking routed to the right location"). */
export interface LeadPayload {
  country: CountryCode;
  locationId: string | null;
  postcode: string;
  products: string[];
  context: { product?: string; swatch?: string; opacity?: string; operation?: string; samples?: string[] };
  windows: number;
  rooms: string[];
  units: Units;
  measurements: { width: number; height: number }[] | null;
  photoCount: number;
  slot: { date: string; time: string; timeZone: string } | "call-me";
  contact: { name: string; phone: string; email?: string };
}

export interface LeadResponse {
  ok: boolean;
  id?: string;
  locationId?: string | null;
  waitlist?: boolean;
  error?: string;
}
