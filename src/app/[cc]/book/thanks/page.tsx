import type { Metadata } from "next";
import { Suspense } from "react";
import { ThanksContent } from "@/components/booking/ThanksContent";

/** Prerendered per URL; see the note in the [cc] layout. */
export const instant = false;

export const metadata: Metadata = { title: "You’re booked", robots: { index: false } };

export default function Thanks() {
  return (
    <section className="container-site flex min-h-[80svh] items-center pt-24 pb-16">
      <Suspense fallback={null}>
        <ThanksContent />
      </Suspense>
    </section>
  );
}
