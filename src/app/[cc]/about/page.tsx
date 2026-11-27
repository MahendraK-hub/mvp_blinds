import type { Metadata } from "next";
import { PartnerStrip } from "@/components/home/HomeSections";
import { ButtonLink } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand, HowItWorks, SectionHeading } from "@/components/ui/Sections";
import { getTeam } from "@/lib/content";
import { stats, values } from "@/lib/content/site";

/** Prerendered per URL; see the note in the [cc] layout. */
export const instant = false;

export const metadata: Metadata = { title: "About us", description: "A design-led window studio that measures, makes and fits." };

export default async function About({ params }: PageProps<"/[cc]/about">) {
  const { cc } = await params;
  const base = `/${cc}`;
  return (
    <>
      <section className="container-site pt-24 md:pt-32">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <p className="mb-4 text-sm font-medium tracking-wide text-olive uppercase">About</p>
            <h1 className="text-h1">Windows are the best part of a room.</h1>
            <p className="mt-5 max-w-md text-lg text-stone">
              We started MVP Window Studio to make custom window treatments simple: one visit, honest advice, a perfect fit.
            </p>
            <ButtonLink href={`${base}/book`} size="lg" className="mt-7">Book free consultation</ButtonLink>
          </Reveal>
          <Reveal delay={0.08}>
            <Media slot="about/founder" alt="Our founder" className="aspect-[4/5] rounded-[1.75rem]" priority sizes="50vw" />
          </Reveal>
        </div>
      </section>

      <section className="container-site section-y">
        <SectionHeading title="What we promise" />
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 0.05}>
              <p className="font-mono text-xs text-brass">0{i + 1}</p>
              <h3 className="mt-2 text-lg font-semibold">{v.title}</h3>
              <p className="mt-1 text-stone">{v.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <HowItWorks />

      <section className="container-site section-y">
        <SectionHeading title="The team" />
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {getTeam().map((m) => (
            <Reveal as="li" key={m.id}>
              <Media slot={m.photoSlot} alt={m.name} className="aspect-[4/5] rounded-[var(--radius-card)]" sizes="25vw" />
              <p className="mt-3 font-semibold">{m.name}</p>
              <p className="text-sm text-stone">{m.role}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="border-y border-sand bg-paper">
        <div className="container-site grid grid-cols-3 gap-6 py-14 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-semibold tracking-tight md:text-5xl">{s.value}</p>
              <p className="mt-1 text-sm text-stone">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
      <PartnerStrip />

      <section className="container-site pb-16">
        <div className="grid grid-cols-3 gap-3 md:gap-5">
          {[1, 2, 3].map((i) => (
            <Media key={i} slot={`about/showroom-${i}`} alt="Our showroom" className="aspect-[3/2] rounded-[var(--radius-card)]" sizes="33vw" />
          ))}
        </div>
      </section>
      <CtaBand base={base} />
    </>
  );
}
