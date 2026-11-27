"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { useLocation } from "@/components/location/LocationProvider";
import { waLink } from "@/lib/location";

/** Persistent thumb-reach actions on phones: Call · WhatsApp · Book. */
export function MobileBar() {
  const { base, contactCity } = useLocation();
  const pathname = usePathname();
  if (pathname.includes("/book")) return null;

  const item = "flex h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium";
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-sand bg-linen/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <div className="flex items-center gap-2 px-3 py-2">
        <a href={`tel:${contactCity.phone.e164}`} className={item} aria-label={`Call ${contactCity.phone.display}`}>
          <Phone className="size-5" aria-hidden />
          Call
        </a>
        <a href={waLink(contactCity.whatsapp)} target="_blank" rel="noopener noreferrer" className={item}>
          <MessageCircle className="size-5" aria-hidden />
          WhatsApp
        </a>
        <Link
          href={`${base}/book`}
          className="flex h-12 flex-[2.2] items-center justify-center gap-2 rounded-full bg-olive text-[15px] font-medium text-white active:scale-[0.98]"
        >
          <CalendarCheck className="size-4.5" aria-hidden />
          Book free visit
        </Link>
      </div>
    </nav>
  );
}
