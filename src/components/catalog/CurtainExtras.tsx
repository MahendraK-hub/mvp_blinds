"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Media } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/Sections";
import { curtainHardware, curtainHeadings } from "@/lib/content/catalog";
import { cn } from "@/lib/cn";

export function CurtainExtras({ shadesHref }: { shadesHref: string }) {
  const [heading, setHeading] = useState<string>(curtainHeadings[1].id);
  const current = curtainHeadings.find((h) => h.id === heading)!;

  return (
    <section className="container-site section-y">
      <SectionHeading eyebrow="Make it yours" title="Pick a heading style" />
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="relative aspect-square overflow-hidden rounded-[1.75rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={heading} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <Media slot={`curtains/heading-${heading}`} alt={current.name} className="absolute inset-0" sizes="(min-width:768px) 50vw, 100vw" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex flex-col justify-center">
          <div role="radiogroup" aria-label="Heading style" className="grid grid-cols-2 gap-3">
            {curtainHeadings.map((h) => (
              <button
                key={h.id}
                type="button"
                role="radio"
                aria-checked={heading === h.id}
                onClick={() => setHeading(h.id)}
                className={cn(
                  "rounded-2xl p-4 text-left ring-1 transition-colors duration-200",
                  heading === h.id ? "bg-ink text-linen ring-ink" : "bg-paper ring-sand hover:ring-stone/40",
                )}
              >
                <span className="block font-semibold">{h.name}</span>
                <span className={cn("mt-1 block text-sm", heading === h.id ? "text-linen/70" : "text-stone")}>{h.body}</span>
              </button>
            ))}
          </div>
          <h3 className="mt-10 mb-3 font-semibold">Hardware</h3>
          <ul className="grid grid-cols-2 gap-3">
            {curtainHardware.map((h) => (
              <li key={h.id} className="flex items-center gap-3 rounded-2xl bg-paper p-3 ring-1 ring-sand">
                <Media slot={`curtains/hardware-${h.id}`} className="size-12 shrink-0 rounded-xl" hideLabel sizes="48px" />
                <span>
                  <span className="block text-sm font-semibold">{h.name}</span>
                  <span className="block text-xs text-stone">{h.body}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-stone">
            Tip: layer sheers over a blackout roller for the best of both.{" "}
            <a href={shadesHref} className="font-medium text-olive underline-offset-4 hover:underline">See roller shades</a>
          </p>
        </div>
      </div>
    </section>
  );
}
