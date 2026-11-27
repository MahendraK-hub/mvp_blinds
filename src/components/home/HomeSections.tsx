import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Clock, Palette, ShieldCheck, Star } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Sections";
import { cn } from "@/lib/cn";
import { categories, motorized } from "@/lib/content/catalog";
import { needs, partners, promises, stats } from "@/lib/content/site";

export function TrustStrip() {
  return (
    <section aria-label="Why customers choose us" className="border-b border-sand">
      <div className="container-site grid grid-cols-2 gap-y-5 py-8 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center gap-3">
            <span className="text-2xl font-semibold tracking-tight md:text-3xl">{s.value}</span>
            {s.star && <Star className="size-5 fill-brass text-brass" aria-hidden />}
            <span className="text-sm text-stone">{s.label}</span>
          </div>
        ))}
        <div className="flex items-center gap-2 text-sm font-medium text-olive">
          <BadgeCheck className="size-5" aria-hidden /> Free in-home measure
        </div>
      </div>
    </section>
  );
}

export function CategoryBento({ base }: { base: string }) {
  const cards = [
    ...categories.map((c) => ({ key: c.slug, name: c.name, short: c.short, slot: c.cardSlot, href: `${base}/${c.slug}`, wide: false })),
    { key: "motorized", name: motorized.name, short: motorized.short, slot: motorized.cardWideSlot, href: `${base}/motorized`, wide: true },
  ];
  return (
    <section id="products" className="container-site section-y scroll-mt-20">
      <SectionHeading eyebrow="Products" title="Find your perfect fit" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-5">
        {cards.map((c, i) => (
          <Reveal
            key={c.key}
            delay={i * 0.05}
            className={cn(i < 3 ? "md:col-span-2" : "md:col-span-3", c.wide && "col-span-2")}
          >
            <Link href={c.href} className="group relative block overflow-hidden rounded-[var(--radius-card)]">
              <Media
                slot={c.slot}
                alt={c.name}
                className={cn(
                  "transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.04]",
                  c.wide ? "aspect-[16/10] md:aspect-[16/11]" : i === 3 ? "aspect-[4/5] md:aspect-[16/11]" : "aspect-[4/5]",
                )}
                sizes="(min-width:768px) 33vw, 50vw"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white md:p-6">
                <div>
                  <h3 className="text-xl font-semibold md:text-2xl">{c.name}</h3>
                  <p className="mt-0.5 hidden text-sm text-white/80 sm:block">{c.short}</p>
                </div>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-white group-hover:text-ink">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function NeedChips({ base }: { base: string }) {
  return (
    <section className="container-site pb-4">
      <Reveal>
        <h2 className="mb-5 text-lg font-semibold">Shop by need</h2>
      </Reveal>
      <ul className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
        {needs.map((n) => (
          <li key={n.id} className="shrink-0">
            <Link
              href={`${base}/${n.href}`}
              className="flex h-14 items-center gap-3 rounded-full bg-paper pr-5 pl-2 text-[15px] font-medium ring-1 ring-sand transition-shadow hover:ring-olive/40 hover:shadow-sm"
            >
              <Media slot={n.slot} className="size-10 rounded-full" hideLabel sizes="40px" />
              {n.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const promiseIcons = { price: BadgeCheck, warranty: ShieldCheck, samples: Palette, "on-time": Clock };

export function PromiseBand() {
  return (
    <section className="border-y border-sand bg-paper">
      <div className="container-site grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((p, i) => {
          const Icon = promiseIcons[p.id];
          return (
            <Reveal key={p.id} delay={i * 0.05} className="flex gap-4">
              <Icon className="mt-0.5 size-6 shrink-0 text-brass" strokeWidth={1.5} aria-hidden />
              <div>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-[15px] text-stone">{p.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function PartnerStrip() {
  return (
    <section aria-label="Brands we fit" className="container-site py-12">
      <ul className="grid grid-cols-3 items-center gap-4 opacity-70 grayscale md:grid-cols-6">
        {partners.map((p) => (
          <li key={p}>
            <Media slot={`partners/${p}`} className="h-12 rounded-lg" sizes="160px" />
          </li>
        ))}
      </ul>
    </section>
  );
}
