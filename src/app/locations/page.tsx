import type { Metadata } from "next";
import Link from "next/link";
import { Wordmark } from "@/components/layout/Wordmark";
import { GlobalChooser } from "@/components/location/GlobalChooser";

export const metadata: Metadata = { title: "Locations", description: "All MVP Window Studio cities by country." };

export default function Locations() {
  return (
    <main id="main" className="min-h-dvh">
      <div className="container-site flex h-[72px] items-center md:h-[88px]">
        <Link href="/" aria-label="MVP Window Studio home"><Wordmark /></Link>
      </div>
      <section className="container-site pt-10 pb-24 md:pt-16">
        <h1 className="text-h1">Our studios</h1>
        <p className="mt-3 mb-10 text-lg text-stone">Pick your city. We’ll remember it next time.</p>
        <GlobalChooser />
      </section>
    </main>
  );
}
