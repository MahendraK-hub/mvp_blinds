import type { Faq, Project, Review, TeamMember } from "./types";

export const brand = {
  name: "MVP Window Studio",
  descriptor: "Blinds · Shades · Shutters · Curtains",
  domain: "mvpwindowstudio.com",
};

export const stats = [
  { value: "4.9", label: "Google rating", star: true },
  { value: "1,200+", label: "Homes fitted" },
  { value: "12", label: "Years experience" },
];

export const needs = [
  { id: "blackout", label: "Blackout", href: "shades?light=blackout", slot: "needs/blackout" },
  { id: "privacy", label: "Privacy", href: "shutters", slot: "needs/privacy" },
  { id: "light-filtering", label: "Soft light", href: "shades?light=filtering", slot: "needs/light-filtering" },
  { id: "energy", label: "Energy saving", href: "shades/honeycomb", slot: "needs/energy-saving" },
  { id: "child-safe", label: "Child-safe", href: "blinds?operation=cordless", slot: "needs/child-safe" },
  { id: "smart", label: "Smart home", href: "motorized", slot: "needs/smart-home" },
] as const;

export const steps = [
  { id: "consult", title: "Free consultation", body: "We visit with samples and ideas. 45 minutes, no obligation.", slot: "how/consult" },
  { id: "measure", title: "Precise measure", body: "Laser-measured on the same visit. No guesswork.", slot: "how/measure" },
  { id: "make", title: "Made to order", body: "Built for your exact windows in 2–3 weeks.", slot: "how/make" },
  { id: "install", title: "Fitted for you", body: "Installed, tested and tidied away in a day.", slot: "how/install" },
];

/** The price promise, written once so every page says the same thing. */
export const pricePromise = {
  title: "Best competitive price",
  line: "We promise the best competitive price available for your windows.",
  detail: "Quoted in writing at your visit. Find the same product for less and we’ll beat it.",
};

export const promises = [
  { id: "price", title: pricePromise.title, body: pricePromise.detail },
  { id: "warranty", title: "Up to 10-year warranty", body: "Parts and fitting, in writing." },
  { id: "samples", title: "Free samples", body: "We bring them to you." },
  { id: "on-time", title: "On-time install", body: "Or your fitting is free." },
] as const;

export const homeFaq: Faq[] = [
  { q: "Do you promise the best price?", a: `${pricePromise.line} ${pricePromise.detail}` },
  { q: "Is the consultation really free?", a: "Yes. The visit, measure and quote are free, with no obligation to buy." },
  { q: "How long does it take?", a: "The visit takes about 45 minutes. Most orders are fitted 2–3 weeks later (shutters 6–8 weeks)." },
  { q: "Do you bring samples?", a: "Yes — fabrics, finishes and working samples so you can see them in your own light." },
  { q: "Can I get a price online?", a: "Every window is different, so we quote exactly at the visit. You’ll get it in writing before you decide." },
  { q: "Do you install too?", a: "Always. We measure, make and fit, then take the packaging away." },
];

export const bookingFaq: Faq[] = [
  { q: "Do I need to measure?", a: "No. We measure everything at the visit." },
  { q: "Is there any obligation?", a: "None. You get a written quote to think over." },
  { q: "Can I change the time?", a: "Yes — just reply to your confirmation or call us." },
];

export const expectations = [
  "45-minute visit at your home",
  "Samples brought to you",
  "Best competitive price, in writing",
  "Exact quote, no obligation",
];

export const values = [
  { title: "Made to measure", body: "Every piece is built for one window — yours." },
  { title: "Best competitive price", body: "We promise the best price available for your windows — and we’ll say when a simpler option is the better one." },
  { title: "Tidy installs", body: "Dust sheets down, packaging gone, everything tested." },
  { title: "Here after", body: "A local team that answers the phone years later." },
];

export const partners = ["partner-1", "partner-2", "partner-3", "partner-4", "partner-5", "partner-6"];

export const smartPlatforms = ["Somfy", "PowerView", "Alexa", "Google Home", "Apple Home"];

export const reviews: Review[] = [
  { id: "r1", name: "Megan R.", suburb: "East Austin", locationId: "us-austin", rating: 5, source: "google", text: "Booked on Monday, measured on Wednesday. The motorized shades are the best thing we’ve done to the house." },
  { id: "r2", name: "Carlos D.", suburb: "Round Rock", locationId: "us-austin", rating: 5, source: "google", text: "No pressure, great samples, and they fitted 14 windows in one morning." },
  { id: "r3", name: "Priya S.", suburb: "Clapham", locationId: "uk-london", rating: 5, source: "google", text: "Our bay window shutters look like they came with the house. Spotless install." },
  { id: "r4", name: "Tom H.", suburb: "Islington", locationId: "uk-london", rating: 5, source: "google", text: "Clear quote, on time, and the blackout blinds actually black out." },
  { id: "r5", name: "Ananya K.", suburb: "Jubilee Hills", locationId: "in-hyderabad", rating: 5, source: "google", text: "They suggested fabrics that handle the sun. The living room is so much cooler now." },
  { id: "r6", name: "Rahul M.", suburb: "Gachibowli", locationId: "in-hyderabad", rating: 5, source: "google", text: "Quick visit, honest advice, perfect fit on very tall windows." },
];

export const team: TeamMember[] = [
  { id: "founder", name: "Alex Morgan", role: "Founder", locationIds: ["us-austin", "uk-london", "in-hyderabad"], photoSlot: "about/founder" },
  { id: "jordan", name: "Jordan Lee", role: "Lead consultant, Austin", locationIds: ["us-austin"], photoSlot: "team/jordan" },
  { id: "sophie", name: "Sophie Clarke", role: "Lead consultant, London", locationIds: ["uk-london"], photoSlot: "team/sophie" },
  { id: "arjun", name: "Arjun Rao", role: "Lead consultant, Hyderabad", locationIds: ["in-hyderabad"], photoSlot: "team/arjun" },
];

export const projects: Project[] = [
  { id: "p01", title: "Sunlit living room", category: "shades", product: "zebra", room: "living", locationId: "us-austin", orientation: "portrait", slot: "gallery/project-01" },
  { id: "p02", title: "Calm main bedroom", category: "curtains", product: "blackout", room: "bedroom", locationId: "uk-london", orientation: "landscape", slot: "gallery/project-02" },
  { id: "p03", title: "Bay window shutters", category: "shutters", product: "wood", room: "living", locationId: "uk-london", orientation: "portrait", slot: "gallery/project-03" },
  { id: "p04", title: "Bright kitchen", category: "blinds", product: "faux-wood", room: "kitchen", locationId: "us-austin", orientation: "landscape", slot: "gallery/project-04" },
  { id: "p05", title: "Home office glare fix", category: "shades", product: "solar", room: "office", locationId: "in-hyderabad", orientation: "landscape", slot: "gallery/project-05" },
  { id: "p06", title: "Nursery blackout", category: "shades", product: "honeycomb", room: "nursery", locationId: "us-austin", orientation: "portrait", slot: "gallery/project-06" },
  { id: "p07", title: "Linen-layered lounge", category: "curtains", product: "linen", room: "living", locationId: "in-hyderabad", orientation: "portrait", slot: "gallery/project-07" },
  { id: "p08", title: "Spa bathroom", category: "shutters", product: "polycore", room: "bathroom", locationId: "uk-london", orientation: "landscape", slot: "gallery/project-08" },
  { id: "p09", title: "Wood blinds study", category: "blinds", product: "wood", room: "office", locationId: "in-hyderabad", orientation: "portrait", slot: "gallery/project-09" },
  { id: "p10", title: "Motorized great room", category: "shades", product: "roller", room: "living", locationId: "us-austin", orientation: "landscape", slot: "gallery/project-10" },
  { id: "p11", title: "Roman shades dining", category: "shades", product: "roman", room: "living", locationId: "uk-london", orientation: "portrait", slot: "gallery/project-11" },
  { id: "p12", title: "Sheer-softened bedroom", category: "curtains", product: "sheer", room: "bedroom", locationId: "in-hyderabad", orientation: "landscape", slot: "gallery/project-12" },
];

export const roomLabels: Record<string, string> = {
  living: "Living room",
  bedroom: "Bedroom",
  kitchen: "Kitchen",
  bathroom: "Bathroom",
  office: "Office",
  nursery: "Nursery",
};
