import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { CategoryBento, NeedChips, PartnerStrip, PromiseBand, TrustStrip } from "@/components/home/HomeSections";
import { MotorizedStory } from "@/components/home/MotorizedStory";
import { CtaBand, FaqSection, GalleryStrip, HowItWorks, ReviewsSection } from "@/components/ui/Sections";
import { getCountry, getLocations, getProjects, getReviewsForCountry } from "@/lib/content";
import { homeFaq } from "@/lib/content/site";

/** Prerendered per URL; see the note in the [cc] layout. */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[cc]">): Promise<Metadata> {
  const { cc } = await params;
  const country = getCountry(cc);
  return {
    title: { absolute: `MVP Window Studio ${country?.name ?? ""} — Blinds, Shades, Shutters & Curtains` },
    alternates: { canonical: `/${cc}`, languages: { "en-US": "/us", "en-GB": "/uk", "en-IN": "/in", "x-default": "/" } },
  };
}

export default async function CountryHome({ params }: PageProps<"/[cc]">) {
  const { cc } = await params;
  const base = `/${cc}`;
  const city = getLocations(cc)[0];

  return (
    <>
      <Hero base={base} />
      <TrustStrip />
      <CategoryBento base={base} />
      <NeedChips base={base} />
      <div className="h-16 md:h-24" />
      <MotorizedStory
        title="Smart shades, quietly brilliant."
        steps={[
          { title: "Tap to lower", body: "Every window from one remote or your phone." },
          { title: "Ask your speaker", body: "Works with Alexa, Google Home and Apple Home." },
          { title: "Set it and forget it", body: "Schedules follow the sun, even when you’re away." },
        ]}
        cta={{ label: "Explore motorized", href: `${base}/motorized` }}
      />
      <HowItWorks />
      <GalleryStrip projects={getProjects()} base={base} />
      <ReviewsSection reviews={getReviewsForCountry(cc)} googleUrl={city?.googleBusinessUrl ?? "#"} />
      <PromiseBand />
      <PartnerStrip />
      <FaqSection items={homeFaq} />
      <CtaBand base={base} />
    </>
  );
}
