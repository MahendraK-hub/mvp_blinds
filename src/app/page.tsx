import type { Metadata } from "next";
import { Wordmark } from "@/components/layout/Wordmark";
import { GlobalChooser } from "@/components/location/GlobalChooser";
import { Media } from "@/components/ui/Media";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { "x-default": "/", "en-US": "/us", "en-GB": "/uk", "en-IN": "/in" } },
};

/** Shown only when the proxy can't match a saved choice or geo country. */
export default function GlobalLanding() {
  return (
    <main id="main" className="min-h-dvh">
      <div className="container-site flex h-[72px] items-center md:h-[88px]">
        <Wordmark />
      </div>
      <section className="container-site grid gap-10 pt-10 pb-20 md:grid-cols-12 md:items-center md:pt-16">
        <div className="md:col-span-6">
          <h1 className="text-display max-w-[11ch]">Beautiful light, made to measure.</h1>
          <p className="mt-5 max-w-md text-lg text-stone">Choose your city to see local products and a free consultation near you. We promise the best competitive price available for your windows.</p>
        </div>
        <Media slot="home/hero" className="aspect-[4/3] rounded-[1.75rem] md:col-span-6" priority />
      </section>
      <section className="container-site pb-24" aria-label="Choose your location">
        <GlobalChooser />
      </section>
    </main>
  );
}
