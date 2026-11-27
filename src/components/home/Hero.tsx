"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { PricePromise } from "@/components/ui/PricePromise";
/** Full-bleed room shot that eases into a framed card as you scroll (Apple-style). */
export function Hero({ base }: { base: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.7], [1, 0.9]);
  const radius = useTransform(scrollYProgress, [0, 0.5], [0, 32]);
  const copyY = useTransform(scrollYProgress, [0, 0.7], [0, -60]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[560px]">
      <motion.div
        className="absolute inset-0 overflow-hidden will-change-transform"
        style={reduce ? undefined : { scale, borderRadius: radius }}
      >
        <Media slot="home/hero" className="absolute inset-0 md:hidden" priority alt="Sunlit living room with soft linen shades" />
        <Media slot="home/hero-video" posterSlot="home/hero" className="absolute inset-0 hidden md:block" priority />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
      </motion.div>

      <motion.div style={reduce ? undefined : { y: copyY }} className="container-site relative flex h-full flex-col justify-end pb-28 text-white md:pb-24">
        <h1 className="text-display animate-rise-in max-w-[11ch]">Beautiful light, made to measure.</h1>
        <div className="animate-rise-in [animation-delay:150ms]">
          <p className="mt-5 max-w-md text-lg text-white/85">Blinds, shades, shutters and curtains — measured and fitted for free.</p>
          <PricePromise tone="onDark" className="mt-4 max-w-md" />
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`${base}/book`} size="lg">Book free consultation</ButtonLink>
            <ButtonLink href="#products" variant="ghost" size="lg" className="text-white ring-1 ring-white/40 hover:bg-white/10">
              Explore products
            </ButtonLink>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
