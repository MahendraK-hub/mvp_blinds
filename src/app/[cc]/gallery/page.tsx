import type { Metadata } from "next";
import { Suspense } from "react";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/ui/Sections";
import { allLocations, getProjects } from "@/lib/content";

/** Prerendered per URL; see the note in the [cc] layout. */
export const instant = false;

export const metadata: Metadata = { title: "Gallery — real homes", description: "Blinds, shades, shutters and curtains we’ve fitted in real homes." };

export default async function Gallery({ params }: PageProps<"/[cc]/gallery">) {
  const { cc } = await params;
  const base = `/${cc}`;
  return (
    <>
      <section className="container-site pt-24 pb-16 md:pt-32">
        <Reveal className="mb-10">
          <h1 className="text-h1">Real homes.</h1>
          <p className="mt-3 text-lg text-stone">Tap any photo to shop the look.</p>
        </Reveal>
        <Suspense fallback={null}>
          <GalleryGrid projects={getProjects()} cities={allLocations()} base={base} />
        </Suspense>
      </section>
      <CtaBand base={base} title="Love a look? We’ll bring it to you." />
    </>
  );
}
