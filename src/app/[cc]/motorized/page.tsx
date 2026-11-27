import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BatteryFull, PlugZap } from "lucide-react";
import { MotorizedStory } from "@/components/home/MotorizedStory";
import { ButtonLink } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { PricePromise } from "@/components/ui/PricePromise";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand, FaqSection, SectionHeading } from "@/components/ui/Sections";
import { getMotorizable, motorized } from "@/lib/content";
import { smartPlatforms } from "@/lib/content/site";
import type { CountryCode } from "@/lib/content/types";

/** Prerendered per URL; see the note in the [cc] layout. */
export const instant = false;

export const metadata: Metadata = {
  title: "Motorized & smart blinds, shades and curtains",
  description: "Quiet motors, app and voice control, and schedules for every window.",
};

export default async function Motorized({ params }: PageProps<"/[cc]/motorized">) {
  const { cc } = await params;
  const base = `/${cc}`;
  const demo = `${base}/book?product=motorized&operation=motorized`;
  const products = getMotorizable(cc as CountryCode);
  const featured = ["shades/roller", "shades/honeycomb", "blinds/wood", "curtains/blackout"]
    .map((k) => products.find((p) => `${p.category}/${p.slug}` === k))
    .filter((p) => p !== undefined);

  return (
    <div className="dark-surface bg-night text-linen">
      <section className="relative h-[100svh] min-h-[560px] overflow-hidden">
        <Media slot="motorized/hero-video" posterSlot="motorized/hero" className="absolute inset-0" dark priority />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
        <div className="container-site relative flex h-full flex-col justify-end pb-24">
          <Reveal>
            <p className="mb-4 text-sm font-medium tracking-wide text-brass uppercase">Motorized</p>
            <h1 className="text-display max-w-[10ch]">{motorized.tagline}</h1>
            <p className="mt-5 max-w-md text-lg text-linen/75">Whisper-quiet motors for shades, blinds and curtain tracks.</p>
            <PricePromise tone="onDark" className="mt-4 max-w-md" />
            <ButtonLink href={demo} variant="light" size="lg" className="mt-8">Book a smart home demo</ButtonLink>
          </Reveal>
        </div>
      </section>

      <MotorizedStory
        title="Control, your way."
        steps={[
          { title: "Remote", body: "A sleek handheld for every room — or one for the whole house." },
          { title: "App", body: "Open, close and group windows from anywhere." },
          { title: "Voice", body: "“Alexa, close the bedroom.” Works with Google and Apple too." },
          { title: "Schedules", body: "Rise with the sun. Cool the house before you’re home." },
        ]}
      />

      <section className="container-site py-14">
        <p className="mb-5 text-center text-sm text-linen/60">Works with</p>
        <ul className="flex flex-wrap items-center justify-center gap-3">
          {smartPlatforms.map((p) => (
            <li key={p} className="rounded-full px-5 py-2.5 text-[15px] ring-1 ring-white/15">{p}</li>
          ))}
        </ul>
      </section>

      <section className="container-site section-y">
        <SectionHeading title="What can be motorized?" className="[&_h2]:text-linen" />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {featured.map((p) => (
            <li key={`${p.category}-${p.slug}`}>
              <Link href={`${base}/${p.category}/${p.slug}`} className="group block">
                <Media slot={`products/${p.category}-${p.slug}-card`} alt={p.name} className="aspect-[4/5] rounded-[var(--radius-card)]" dark sizes="25vw" />
                <p className="mt-3 flex items-center justify-between font-semibold">
                  {p.name} <ArrowUpRight className="size-4 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-site pb-24">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { icon: BatteryFull, title: "Battery", body: "No electrician, no wiring. Recharge every 6–12 months. Perfect for existing homes.", slot: "motorized/battery" },
            { icon: PlugZap, title: "Hardwired", body: "Set-and-forget power. Ideal for new builds, renovations and very large windows.", slot: "motorized/hardwired" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06} className="overflow-hidden rounded-[1.75rem] bg-white/5 ring-1 ring-white/10">
              <Media slot={c.slot} className="aspect-[16/9]" dark sizes="50vw" />
              <div className="p-7">
                <c.icon className="size-6 text-brass" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-3 text-xl font-semibold">{c.title}</h3>
                <p className="mt-1 text-linen/70">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="bg-linen text-ink">
        <FaqSection items={motorized.faq} />
        <CtaBand base={base} href={demo} title="See smart shades in action." sub="We bring a working demo to your home. Free." label="Book a smart home demo" />
      </div>
    </div>
  );
}
