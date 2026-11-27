import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Accordion } from "./Accordion";
import { ButtonLink } from "./Button";
import { Media } from "./Media";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/cn";
import { steps } from "@/lib/content/site";
import type { Faq, Project, Review } from "@/lib/content/types";

export function SectionHeading({
  eyebrow,
  title,
  action,
  className,
}: {
  eyebrow?: string;
  title: string;
  action?: { label: string; href: string };
  className?: string;
}) {
  return (
    <Reveal className={cn("mb-10 flex items-end justify-between gap-6 md:mb-14", className)}>
      <div>
        {eyebrow && <p className="mb-3 text-sm font-medium tracking-wide text-olive uppercase">{eyebrow}</p>}
        <h2 className="text-h2 max-w-[20ch]">{title}</h2>
      </div>
      {action && (
        <Link href={action.href} className="group hidden shrink-0 items-center gap-1.5 text-[15px] font-medium text-olive sm:inline-flex">
          {action.label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      )}
    </Reveal>
  );
}

export function CtaBand({
  base,
  title = "See it in your home. Free.",
  sub = "A 45-minute visit with samples, a laser measure and the best competitive price, in writing.",
  href,
  label = "Book free consultation",
}: {
  base: string;
  title?: string;
  sub?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="container-site pb-16 md:pb-24">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-olive px-6 py-16 text-center text-white md:px-16 md:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{ backgroundImage: "repeating-linear-gradient(180deg, rgba(255,255,255,0.06) 0 2px, transparent 2px 28px)" }}
        />
        <h2 className="text-h1 relative mx-auto max-w-[16ch]">{title}</h2>
        <p className="relative mx-auto mt-4 max-w-md text-white/75">{sub}</p>
        <ButtonLink href={href ?? `${base}/book`} variant="light" size="lg" className="relative mt-8">
          {label}
        </ButtonLink>
      </Reveal>
    </section>
  );
}

export function FaqSection({ items, title = "Questions, answered" }: { items: Faq[]; title?: string }) {
  return (
    <section className="container-site section-y grid gap-10 md:grid-cols-12">
      <Reveal className="md:col-span-4">
        <h2 className="text-h2">{title}</h2>
      </Reveal>
      <Reveal className="md:col-span-8" delay={0.05}>
        <Accordion items={items} />
      </Reveal>
    </section>
  );
}

export function Stars({ n = 5, className }: { n?: number; className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5", className)} aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} className="size-4 fill-brass text-brass" aria-hidden />
      ))}
    </span>
  );
}

export function ReviewsSection({ reviews, googleUrl }: { reviews: Review[]; googleUrl: string }) {
  return (
    <section className="section-y overflow-hidden">
      <div className="container-site">
        <SectionHeading eyebrow="Reviews" title="Loved in real homes" />
        <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
          {reviews.slice(0, 3).map((r, i) => (
            <Reveal as="li" key={r.id} delay={i * 0.06} className="w-[85%] shrink-0 snap-center rounded-[var(--radius-card)] bg-paper p-7 ring-1 ring-sand md:w-auto">
              <Stars n={r.rating} />
              <blockquote className="mt-4 text-lg leading-snug">“{r.text}”</blockquote>
              <p className="mt-6 text-sm text-stone">
                {r.name} · {r.suburb}
              </p>
            </Reveal>
          ))}
        </ul>
        <a href={googleUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-stone hover:text-ink">
          <Star className="size-4 fill-brass text-brass" aria-hidden /> 4.9 average from 380+ Google reviews
        </a>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="container-site section-y">
      <SectionHeading eyebrow="How it works" title="Four steps. We do the work." />
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal as="li" key={s.id} delay={i * 0.07}>
            <Media slot={s.slot} className="aspect-[4/3] rounded-[var(--radius-card)]" sizes="(min-width:1024px) 280px, 50vw" />
            <p className="mt-5 font-mono text-xs text-stone">0{i + 1}</p>
            <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
            <p className="mt-1 text-[15px] text-stone">{s.body}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function GalleryStrip({
  projects,
  base,
  title = "In real homes",
  href,
}: {
  projects: Project[];
  base: string;
  title?: string;
  href?: string;
}) {
  if (!projects.length) return null;
  return (
    <section className="container-site section-y">
      <SectionHeading eyebrow="Gallery" title={title} action={{ label: "See all projects", href: href ?? `${base}/gallery` }} />
      <div className="columns-2 gap-4 md:columns-3 md:gap-6">
        {projects.slice(0, 6).map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 0.06} className="mb-4 break-inside-avoid md:mb-6">
            <Link href={`${base}/gallery?p=${p.id}`} className="group block">
              <Media
                slot={p.slot}
                alt={p.title}
                className={cn(
                  "rounded-[var(--radius-card)] transition-transform duration-500 ease-[var(--ease-soft)] group-hover:scale-[0.985]",
                  p.orientation === "portrait" ? "aspect-[2/3]" : "aspect-[3/2]",
                )}
                sizes="(min-width:768px) 33vw, 50vw"
              />
              <p className="mt-2 text-sm text-stone">{p.title}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
