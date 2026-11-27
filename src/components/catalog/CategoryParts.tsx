import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Media, ResponsiveMedia } from "@/components/ui/Media";
import { PricePromise } from "@/components/ui/PricePromise";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Sections";
import { swatchSets } from "@/lib/content/catalog";
import type { Country, Product, SwatchSetKey } from "@/lib/content/types";
import { budgetLabel } from "@/lib/location";

export function PageHero({
  eyebrow,
  title,
  sub,
  slot,
  mobileSlot,
  cta,
  secondary,
}: {
  eyebrow?: string;
  title: string;
  sub: string;
  slot: string;
  mobileSlot: string;
  cta: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="container-site pt-24 md:pt-32">
      <Reveal className="max-w-3xl">
        {eyebrow && <p className="mb-4 text-sm font-medium tracking-wide text-olive uppercase">{eyebrow}</p>}
        <h1 className="text-h1">{title}</h1>
        <p className="mt-4 max-w-xl text-lg text-stone">{sub}</p>
        <PricePromise className="mt-4" />
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href={cta.href} size="lg">{cta.label}</ButtonLink>
          {secondary && <ButtonLink href={secondary.href} variant="secondary" size="lg">{secondary.label}</ButtonLink>}
        </div>
      </Reveal>
      <Reveal delay={0.1} className="mt-10 md:mt-14">
        <ResponsiveMedia slot={slot} mobileSlot={mobileSlot} className="aspect-[4/5] rounded-[1.75rem] md:aspect-[16/7]" priority alt={title} />
      </Reveal>
    </section>
  );
}

const Dots = ({ n }: { n: number }) => (
  <span className="inline-flex gap-1" aria-label={`${n} out of 5`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <span key={i} className={`size-2 rounded-full ${i <= n ? "bg-olive" : "bg-sand"}`} />
    ))}
  </span>
);

export function CompareTable({ products, country }: { products: Product[]; country: Country }) {
  const rows: { key: keyof Product["compare"]; label: string }[] = [
    { key: "light", label: "Light control" },
    { key: "privacy", label: "Privacy" },
    { key: "insulation", label: "Insulation" },
    { key: "moisture", label: "Moisture resistance" },
  ];
  return (
    <section className="container-site section-y">
      <SectionHeading eyebrow="Compare" title="Which one is right?" />
      <Reveal className="overflow-x-auto rounded-[var(--radius-card)] bg-paper ring-1 ring-sand">
        <table className="w-full min-w-[640px] text-left text-[15px]">
          <thead>
            <tr className="border-b border-sand">
              <th scope="col" className="p-5 font-medium text-stone"><span className="sr-only">Feature</span></th>
              {products.map((p) => (
                <th key={p.slug} scope="col" className="p-5 font-semibold">
                  <Link href={`/${country.code}/${p.category}/${p.slug}`} className="hover:text-olive">{p.name}</Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className="border-b border-sand/70">
                <th scope="row" className="p-5 font-medium text-stone">{r.label}</th>
                {products.map((p) => (
                  <td key={p.slug} className="p-5"><Dots n={p.compare[r.key]} /></td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row" className="p-5 font-medium text-stone">Price</th>
              {products.map((p) => (
                <td key={p.slug} className="p-5">{budgetLabel(p.budget, country)}</td>
              ))}
            </tr>
          </tbody>
        </table>
        <p className="border-t border-sand px-5 py-4 text-sm text-stone">Budget guides only. We promise the best competitive price on your exact quote.</p>
      </Reveal>
    </section>
  );
}

export function SwatchTeaser({ set, country, bookHref }: { set: SwatchSetKey; country: Country; bookHref: string }) {
  const swatches = swatchSets[set];
  return (
    <section className="container-site pb-8">
      <Reveal className="grid items-center gap-8 rounded-[1.75rem] bg-paper p-6 ring-1 ring-sand md:grid-cols-2 md:p-12">
        <div>
          <h2 className="text-h2">Feel it first.</h2>
          <p className="mt-3 text-stone">Popular {country.colourWord}s and fabrics. We bring up to five free samples to your visit.</p>
          <ButtonLink href={bookHref} variant="secondary" className="mt-6">Order free samples</ButtonLink>
        </div>
        <ul className="grid grid-cols-4 gap-3">
          {swatches.slice(0, 8).map((s) => (
            <li key={s.id} className="text-center">
              <span className="block aspect-square rounded-2xl ring-1 ring-black/5" style={{ backgroundColor: s.hex }} />
              <span className="mt-2 block text-xs text-stone">{s.name}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function RelatedRail({ products, country, title = "You may also like" }: { products: Product[]; country: Country; title?: string }) {
  if (!products.length) return null;
  return (
    <section className="section-y overflow-hidden">
      <div className="container-site">
        <SectionHeading title={title} />
        <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 md:mx-0 md:px-0">
          {products.map((p) => (
            <li key={`${p.category}-${p.slug}`} className="w-[70%] shrink-0 snap-start sm:w-[40%] lg:w-[23%]">
              <Link href={`/${country.code}/${p.category}/${p.slug}`} className="group block">
                <Media slot={`products/${p.category}-${p.slug}-card`} alt={p.name} className="aspect-[4/5] rounded-[var(--radius-card)]" sizes="280px" />
                <p className="mt-3 font-semibold group-hover:text-olive">{p.name}</p>
                <p className="text-sm text-stone">{p.tags.join(" · ")}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
