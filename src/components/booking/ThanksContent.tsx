"use client";

import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Check, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { useLocation } from "@/components/location/LocationProvider";
import { getLocationById } from "@/lib/content";
import { waLink } from "@/lib/location";

export function ThanksContent() {
  const params = useSearchParams();
  const { base, contactCity } = useLocation();
  const loc = getLocationById(params.get("loc") ?? "") ?? contactCity;
  const waitlist = params.get("waitlist") === "1";
  const slot = params.get("slot");
  const when = slot
    ? new Date(`${slot.split(" ")[0]}T12:00:00`).toLocaleDateString(loc.country === "us" ? "en-US" : "en-GB", { weekday: "long", day: "numeric", month: "long" }) + ` at ${slot.split(" ")[1]}`
    : null;

  return (
    <div className="mx-auto max-w-xl text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="mx-auto flex size-20 items-center justify-center rounded-full bg-olive text-white"
      >
        <Check className="size-9" strokeWidth={2.5} aria-hidden />
      </motion.div>
      <h1 className="text-h1 mt-8">{waitlist ? "You’re on the list." : "You’re booked."}</h1>
      <p className="mt-4 text-lg text-stone">
        {waitlist
          ? "We’re not in your area yet, but we’ll be in touch as soon as we are."
          : when
            ? `MVP ${loc.name} will see you ${when}. We’ll confirm by text shortly.`
            : `MVP ${loc.name} will call you shortly to pick a time.`}
      </p>
      {params.get("ref") && <p className="mt-2 text-sm text-stone">Reference {params.get("ref")}</p>}
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <a href={`tel:${loc.phone.e164}`} className="inline-flex h-12 items-center gap-2 rounded-full bg-paper px-5 ring-1 ring-sand">
          <Phone className="size-4" aria-hidden /> {loc.phone.display}
        </a>
        <a href={waLink(loc.whatsapp)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-paper px-5 ring-1 ring-sand">
          <MessageCircle className="size-4" aria-hidden /> WhatsApp
        </a>
      </div>
      <ButtonLink href={`${base}/gallery`} variant="ghost" className="mt-6">Get inspired while you wait →</ButtonLink>
    </div>
  );
}
