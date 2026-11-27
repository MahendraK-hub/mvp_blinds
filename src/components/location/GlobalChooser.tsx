import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { getCountries, getLocations } from "@/lib/content";

export function GlobalChooser() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {getCountries().map((c) => (
        <div key={c.code} className="rounded-[var(--radius-card)] bg-paper p-6 ring-1 ring-sand">
          <Link href={`/${c.code}`} className="group flex items-center justify-between text-lg font-semibold">
            {c.name}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <ul className="mt-4 space-y-1">
            {getLocations(c.code).map((l) => (
              <li key={l.id}>
                <Link href={`/${c.code}/${l.slug}`} className="-mx-2 flex h-11 items-center gap-2 rounded-xl px-2 text-[15px] hover:bg-linen">
                  <MapPin className="size-4 text-olive" aria-hidden /> {l.name} <span className="text-stone">· {l.region}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
