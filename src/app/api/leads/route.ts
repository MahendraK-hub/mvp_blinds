import { NextResponse } from "next/server";
import { getCountry, getLocationById, getLocations } from "@/lib/content";
import type { LeadPayload, LeadResponse } from "@/lib/lead";
import { matchPostcode } from "@/lib/location";

export async function POST(request: Request) {
  let lead: LeadPayload;
  try {
    lead = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json<LeadResponse>({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const country = getCountry(lead.country);
  const phoneDigits = lead.contact?.phone?.replace(/\D/g, "") ?? "";
  if (!country || !lead.contact?.name?.trim() || phoneDigits.length < 7 || !lead.products?.length) {
    return NextResponse.json<LeadResponse>({ ok: false, error: "Missing details" }, { status: 422 });
  }

  // The postcode decides routing; a preset city only applies if it covers the postcode.
  const match = matchPostcode(lead.postcode ?? "", getLocations(country.code));
  const location = match?.location ?? (lead.locationId ? getLocationById(lead.locationId) : undefined);
  const waitlist = !match;
  const id = `MVP-${Date.now().toString(36).toUpperCase()}`;

  // TODO(booking): integrations are stubbed for the first build.
  //  1. Cal.com — create the booking on `location.booking.calEventId` for `lead.slot` (city time zone).
  //  2. Resend — email the lead to `location.booking.leadInbox` and a confirmation to the customer.
  //  3. Lead store / CRM — persist `{ id, ...lead, locationId, waitlist }` (Sanity, Postgres or a Sheet).
  //  4. Waitlist — leads outside every service area are tagged `waitlist: true` for demand data.
  console.info("[lead:stub]", JSON.stringify({ ...lead, id, waitlist, locationId: location?.id ?? null, inbox: location?.booking.leadInbox }));

  return NextResponse.json<LeadResponse>({ ok: true, id, locationId: location?.id ?? null, waitlist });
}
