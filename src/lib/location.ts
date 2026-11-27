import type { Country, Location } from "./content/types";

export const LOCATION_COOKIE = "mvp_loc";

export const normalisePostcode = (raw: string) => raw.toUpperCase().replace(/[^A-Z0-9]/g, "");

/** Finds which location (and area) serves a postcode. Longest prefix wins. */
export function matchPostcode(raw: string, candidates: Location[]) {
  const code = normalisePostcode(raw);
  if (code.length < 2) return null;
  let best: { location: Location; area: string; len: number } | null = null;
  for (const location of candidates) {
    for (const area of location.serviceAreas) {
      for (const prefix of area.postcodes) {
        if (code.startsWith(prefix) && (!best || prefix.length > best.len)) {
          best = { location, area: area.name, len: prefix.length };
        }
      }
    }
  }
  return best ? { location: best.location, area: best.area } : null;
}

export function looksComplete(raw: string, country: Country) {
  const code = normalisePostcode(raw);
  if (country.code === "us") return /^\d{5}$/.test(code);
  if (country.code === "in") return /^\d{6}$/.test(code);
  return code.length >= 5;
}

function partsIn(timeZone: string, date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export function openState(location: Location, now = new Date()) {
  const { day, minutes } = partsIn(location.timeZone, now);
  const today = location.hours[day];
  if (today && minutes >= toMinutes(today[0]) && minutes < toMinutes(today[1])) {
    return { open: true, label: `Open now · until ${formatTime(today[1], location)}` };
  }
  for (let i = 0; i < 7; i++) {
    const d = (day + i) % 7;
    const h = location.hours[d];
    if (!h) continue;
    if (i === 0 && minutes >= toMinutes(h[0])) continue;
    const when = i === 0 ? "today" : i === 1 ? "tomorrow" : DAY_NAMES[d];
    return { open: false, label: `Closed · opens ${when} ${formatTime(h[0], location)}` };
  }
  return { open: false, label: "Closed" };
}

export const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function formatTime(hhmm: string, location: Location) {
  const [h, m] = hhmm.split(":").map(Number);
  const d = new Date(Date.UTC(2020, 0, 1, h, m));
  const locale = location.country === "us" ? "en-US" : "en-GB";
  return new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(d);
}

export function formatSize(mm: number, units: "in" | "cm") {
  return units === "in" ? `${Math.round(mm / 25.4)}″` : `${Math.round(mm / 10)} cm`;
}

export function currencySymbol(country: Country) {
  const parts = new Intl.NumberFormat(country.locale, { style: "currency", currency: country.currency }).formatToParts(0);
  return parts.find((p) => p.type === "currency")?.value ?? "$";
}

export const budgetLabel = (budget: number, country: Country) => currencySymbol(country).repeat(budget);

export const waLink = (e164: string, text = "Hi! I'd like a free consultation.") =>
  `https://wa.me/${e164.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
