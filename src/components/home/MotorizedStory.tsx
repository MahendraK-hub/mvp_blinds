"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Media } from "@/components/ui/Media";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export interface StoryStep {
  title: string;
  body: string;
}

/**
 * Pinned window while copy steps past; the shade lowers with scroll progress
 * so the animation explains what motorization does.
 */
export function MotorizedStory({
  steps,
  title,
  cta,
}: {
  steps: StoryStep[];
  title: string;
  cta?: { label: string; href: string };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const shade = useTransform(scrollYProgress, [0.05, 0.85], [0.12, 0.92]);
  const glow = useTransform(scrollYProgress, [0.05, 0.85], [1, 0.35]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length * 0.999))));
  });

  const windowVisual = (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-[#1d1c19] ring-1 ring-white/10 md:aspect-square">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { opacity: glow }}>
        <Media slot="motorized/story-video" posterSlot="motorized/remote" className="absolute inset-0" dark />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(70% 60% at 60% 30%, rgba(232,196,140,0.45), transparent 70%)" }}
      />
      <motion.div
        aria-hidden
        className="absolute inset-x-[8%] top-[6%] h-[88%] origin-top rounded-b-md bg-[#d9cdb8] shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
        style={{
          scaleY: reduce ? 0.6 : shade,
          backgroundImage: "repeating-linear-gradient(180deg, rgba(0,0,0,0.06) 0 1px, transparent 1px 10px)",
        }}
      />
      <div aria-hidden className="absolute inset-x-[6%] top-[4%] h-[3%] rounded-full bg-[#2b2a26] ring-1 ring-white/10" />
      <div aria-hidden className="absolute inset-0 ring-[14px] ring-[#121211] ring-inset" />
    </div>
  );

  if (reduce) {
    return (
      <section className="dark-surface bg-night text-linen">
        <div className="container-site section-y grid items-center gap-12 md:grid-cols-2">
          {windowVisual}
          <div>
            <h2 className="text-h1">{title}</h2>
            <ol className="mt-8 space-y-6">
              {steps.map((s) => (
                <li key={s.title}>
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="text-linen/70">{s.body}</p>
                </li>
              ))}
            </ol>
            {cta && <ButtonLink href={cta.href} variant="light" size="lg" className="mt-10">{cta.label}</ButtonLink>}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="dark-surface relative bg-night text-linen" style={{ height: `${100 + steps.length * 45}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="container-site grid items-center gap-8 md:grid-cols-2 md:gap-16">
          <div className="mx-auto w-full max-w-[min(420px,52svh)] md:order-2 md:max-w-none">{windowVisual}</div>
          <div>
            <h2 className="text-h1 max-w-[12ch]">{title}</h2>
            <div className="relative mt-6 h-28 md:mt-10 md:h-32">
              {steps.map((s, i) => (
                <motion.div
                  key={s.title}
                  className="absolute inset-0"
                  initial={false}
                  animate={{ opacity: active === i ? 1 : 0, y: active === i ? 0 : active > i ? -16 : 16 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden={active !== i}
                >
                  <h3 className="text-2xl font-semibold md:text-3xl">{s.title}</h3>
                  <p className="mt-2 max-w-sm text-linen/70">{s.body}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 flex gap-2" aria-hidden>
              {steps.map((s, i) => (
                <span key={s.title} className={cn("h-1 rounded-full transition-all duration-300", active === i ? "w-8 bg-brass" : "w-3 bg-white/20")} />
              ))}
            </div>
            {cta && <ButtonLink href={cta.href} variant="light" size="lg" className="mt-8">{cta.label}</ButtonLink>}
          </div>
        </div>
      </div>
    </section>
  );
}
