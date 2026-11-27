import { NextResponse, type NextRequest } from "next/server";

/**
 * First visit to `/`: route to the saved location, else the visitor's country
 * (Vercel geo header), else show the global chooser. Never redirects any
 * other path, so shared links like /uk/london always win.
 */
const LIVE = new Set(["us", "uk", "in"]);
const GEO_TO_CC: Record<string, string> = { US: "us", GB: "uk", IN: "in" };

export function proxy(request: NextRequest) {
  const saved = request.cookies.get("mvp_loc")?.value;
  const savedCc = saved ? decodeURIComponent(saved).split("/")[0] : undefined;
  if (savedCc && LIVE.has(savedCc)) {
    return NextResponse.redirect(new URL(`/${savedCc}`, request.url));
  }

  const geo = request.headers.get("x-vercel-ip-country")?.toUpperCase();
  const cc = geo ? GEO_TO_CC[geo] : undefined;
  if (cc) return NextResponse.redirect(new URL(`/${cc}`, request.url));

  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
