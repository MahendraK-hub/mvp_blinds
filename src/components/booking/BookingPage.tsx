import { Suspense } from "react";
import { Check } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Media } from "@/components/ui/Media";
import { PricePromise } from "@/components/ui/PricePromise";
import { getLocations } from "@/lib/content";
import { bookingFaq, expectations } from "@/lib/content/site";
import type { Country } from "@/lib/content/types";
import { BookingWizard } from "./BookingWizard";

export function BookingPage({ country, presetCityId }: { country: Country; presetCityId?: string }) {
  const cities = getLocations(country.code);
  return (
    <section className="container-site pt-24 pb-32 md:pt-32 md:pb-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="mb-3 text-sm font-medium tracking-wide text-olive uppercase">Free consultation</p>
          <PricePromise className="mb-6" />
          <Suspense fallback={<div className="h-[520px] animate-pulse rounded-[1.75rem] bg-paper/60" />}>
            <BookingWizard country={country} cities={cities} presetCityId={presetCityId} />
          </Suspense>
        </div>
        <aside className="lg:col-span-5" aria-label="What to expect">
          <div className="space-y-6 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[1.75rem] bg-paper ring-1 ring-sand">
              <Media slot="book/consultant" alt="Consultant showing samples at a window" className="hidden aspect-[16/10] lg:block" sizes="40vw" />
              <div className="p-6">
                <h2 className="font-semibold">What to expect</h2>
                <ul className="mt-4 space-y-3">
                  {expectations.map((e) => (
                    <li key={e} className="flex items-center gap-3 text-[15px]">
                      <Check className="size-4 text-brass" aria-hidden /> {e}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Accordion items={bookingFaq} className="hidden lg:block" />
          </div>
        </aside>
      </div>
    </section>
  );
}
