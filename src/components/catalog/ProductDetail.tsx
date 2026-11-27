"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Package } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { buttonClass } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { PricePromise } from "@/components/ui/PricePromise";
import type { Country, LightControl, Operation, Product, Swatch } from "@/lib/content/types";
import { budgetLabel, formatSize } from "@/lib/location";
import { cn } from "@/lib/cn";

const SAMPLE_KEY = "mvp_samples";
const MAX_SAMPLES = 5;

const opacityLabels: Partial<Record<LightControl, string>> = {
  sheer: "Sheer",
  filtering: "Light filtering",
  blackout: "Blackout",
};
const opacityBrightness: Record<string, number> = { sheer: 1.08, filtering: 1, blackout: 0.82 };
const opLabels: Record<Operation, string> = { corded: "Cord", cordless: "Cordless", wand: "Wand", motorized: "Motorized" };

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              "h-11 rounded-full px-4 text-sm font-medium ring-1 transition-colors duration-200",
              value === o.value ? "bg-ink text-linen ring-ink" : "bg-paper ring-sand hover:ring-stone/40",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function ProductDetail({ product, swatches, country }: { product: Product; swatches: Swatch[]; country: Country }) {
  const base = `products/${product.category}-${product.slug}`;
  const shots = [1, 2, 3, 4].map((i) => `${base}-${i}`);
  const opacities = product.light.filter((l) => l in opacityLabels);

  const [shot, setShot] = useState(0);
  const [swatch, setSwatch] = useState(swatches[0]);
  const [opacity, setOpacity] = useState<LightControl | "">(opacities[0] ?? "");
  const [operation, setOperation] = useState<Operation>(product.operations.includes("cordless") ? "cordless" : product.operations[0]);
  const [mount, setMount] = useState(product.mounts[0]);
  const [samples, setSamples] = useState<string[]>([]);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
      setSamples(JSON.parse(localStorage.getItem(SAMPLE_KEY) ?? "[]"));
    } catch {}
  }, []);

  const sampleName = `${product.name} – ${swatch.name}`;
  const inBox = samples.includes(sampleName);
  const toggleSample = () => {
    const next = inBox ? samples.filter((s) => s !== sampleName) : [...samples, sampleName].slice(-MAX_SAMPLES);
    setSamples(next);
    localStorage.setItem(SAMPLE_KEY, JSON.stringify(next));
  };

  const q = new URLSearchParams({
    product: `${product.category}/${product.slug}`,
    swatch: swatch.name,
    operation,
    ...(opacity ? { opacity } : {}),
  });
  const bookHref = `/${country.code}/book?${q}`;
  const samplesHref = `/${country.code}/book?${new URLSearchParams({ product: `${product.category}/${product.slug}`, samples: samples.join("|") })}`;

  return (
    <section className="container-site pt-20 md:pt-28">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-stone">
        <Link href={`/${country.code}/${product.category}`} className="hover:text-ink">
          ← {product.category[0].toUpperCase() + product.category.slice(1)}
        </Link>
      </nav>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-24">
            <div className="relative aspect-square overflow-hidden rounded-[1.75rem]" style={{ filter: `brightness(${opacityBrightness[opacity] ?? 1})` }}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={shot} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                  <Media slot={shots[shot]} alt={`${product.name} in ${swatch.name}`} tint={swatch.hex} className="absolute inset-0" priority sizes="(min-width:1024px) 58vw, 100vw" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {shots.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setShot(i)}
                  aria-label={`Show photo ${i + 1}`}
                  aria-pressed={shot === i}
                  className={cn("overflow-hidden rounded-xl ring-2 transition-shadow", shot === i ? "ring-olive" : "ring-transparent")}
                >
                  <Media slot={s} className="aspect-square" hideLabel sizes="120px" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <h1 className="text-h1">{product.name}</h1>
          <p className="mt-3 text-lg text-stone">{product.pitch}</p>
          <p className="mt-4 flex flex-wrap items-center gap-2">
            {product.tags.map((t) => (
              <span key={t} className="rounded-full bg-sand/60 px-3 py-1 text-sm">{t}</span>
            ))}
            <span className="rounded-full px-3 py-1 text-sm ring-1 ring-sand" aria-label={`Budget tier ${product.budget} of 3`}>
              {budgetLabel(product.budget, country)}
            </span>
          </p>

          <div className="mt-8 space-y-7">
            <fieldset>
              <legend className="mb-2 text-sm font-medium">
                {country.colourWord === "color" ? "Color" : "Colour"}: <span className="text-stone">{swatch.name}</span>
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {swatches.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSwatch(s)}
                    aria-label={s.name}
                    aria-pressed={swatch.id === s.id}
                    className={cn(
                      "relative size-11 rounded-full ring-1 ring-black/10 transition-transform duration-200 hover:scale-105",
                      swatch.id === s.id && "ring-2 ring-olive ring-offset-2 ring-offset-linen",
                    )}
                    style={{ backgroundColor: s.hex }}
                  />
                ))}
              </div>
            </fieldset>
            {opacities.length > 1 && (
              <Segmented
                label="Opacity"
                value={opacity as LightControl}
                onChange={setOpacity}
                options={opacities.map((o) => ({ value: o, label: opacityLabels[o]! }))}
              />
            )}
            <Segmented label="Operation" value={operation} onChange={setOperation} options={product.operations.map((o) => ({ value: o, label: opLabels[o] }))} />
            {product.mounts.length > 1 && (
              <Segmented label="Mount" value={mount} onChange={setMount} options={product.mounts.map((m) => ({ value: m, label: m === "inside" ? "Inside frame" : "Outside frame" }))} />
            )}
          </div>

          <PricePromise className="mt-8" />
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link href={bookHref} className={buttonClass("primary", "lg", "flex-1")}>Book free consultation</Link>
            <button type="button" onClick={toggleSample} className={buttonClass("secondary", "lg", "flex-1")} aria-pressed={inBox}>
              {inBox ? <Check className="size-4" aria-hidden /> : <Package className="size-4" aria-hidden />}
              {inBox ? "In sample box" : "Get free sample"}
            </button>
          </div>
          {samples.length > 0 && (
            <p className="mt-3 text-sm text-stone" role="status">
              Sample box: {samples.length}/{MAX_SAMPLES}.{" "}
              <Link href={samplesHref} className="font-medium text-olive underline-offset-4 hover:underline">We’ll bring them to your visit →</Link>
            </p>
          )}
          <p className="mt-4 text-sm text-stone">Your choices are passed to the booking form. Nothing to pay online.</p>

          <ul className="mt-10 space-y-5 border-t border-sand pt-8">
            {product.features.map((ft) => (
              <li key={ft.title} className="flex gap-4">
                <Check className="mt-1 size-5 shrink-0 text-brass" aria-hidden />
                <div>
                  <p className="font-semibold">{ft.title}</p>
                  <p className="text-[15px] text-stone">{ft.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <Accordion
            className="mt-10"
            items={[
              { q: "Materials", a: product.material },
              {
                q: "Maximum size",
                a: `Up to ${formatSize(product.maxSizeMm.width, country.units)} wide × ${formatSize(product.maxSizeMm.height, country.units)} high per piece.`,
              },
              { q: "Warranty", a: `${product.warrantyYears}-year warranty on parts and fitting.` },
              { q: "Care", a: product.care },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
