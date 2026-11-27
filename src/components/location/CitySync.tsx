"use client";

import { useEffect } from "react";
import type { Location } from "@/lib/content/types";
import { saveLocation, useLocation } from "./LocationProvider";

/** A city in the URL beats any saved choice, so visiting /uk/london selects London. */
export function CitySync({ location }: { location: Location }) {
  const { city } = useLocation();
  useEffect(() => {
    if (city?.id !== location.id) saveLocation(location);
  }, [city?.id, location]);
  return null;
}
