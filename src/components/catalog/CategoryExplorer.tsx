"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import type { Country, LightControl, Operation, Product } from "@/lib/content/types";
import { budgetLabel } from "@/lib/location";
import { roomLabels } from "@/lib/content/site";
import { cn } from "@/lib/cn";
import { ProductCard } from "./ProductCard";

const lightLabels: Record<LightControl, string> = {
  blackout: "Blackout",
  filtering: "Light filtering",
  sheer: "Sheer",
  adjustable: "Adjustable",
};
const opLabels: Record<Operation, string> = {
  cordless: "Cordless",
  motorized: "Motorized",
  wand: "Wand",
  corded: "Corded",
};

type Filters = { light?: string; operation?: string; budget?: string; room?: string };

function apply(products: Product[], f: Filters) {
  return products.filter(
    (p) =>
      (!f.light || p.light.includes(f.light as LightControl)) &&
      (!f.operation || p.operations.includes(f.operation as Operation)) &&
      (!f.budget || p.budget === Number(f.budget)) &&
      (!f.room || p.rooms.includes(f.room as Product["rooms"][number])),
  );
}

export function ProductGrid({ products, country }: { products: Product[]; country: Country }) {
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      <AnimatePresence mode="popLayout" initial={false}>
        {products.map((p) => (
          <motion.li
            key={p.slug}
            layout
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProductCard product={p} country={country} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

function ChipGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value?: string;
  onChange: (v?: string) => void;
}) {
  if (options.length < 2) return null;
  return (
    <div role="group" aria-label={label} className="flex shrink-0 items-center gap-1.5">
      {options.map((o) => {
        const on = value === o.value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(on ? undefined : o.value)}
            className={cn(
              "h-10 rounded-full px-4 text-sm font-medium whitespace-nowrap ring-1 transition-colors duration-200",
              on ? "bg-ink text-linen ring-ink" : "bg-paper ring-sand hover:ring-stone/40",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/** Instant client-side filters, mirrored in the URL so a filtered view can be shared. */
export function CategoryExplorer({ products, country }: { products: Product[]; country: Country }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const f: Filters = {
    light: params.get("light") ?? undefined,
    operation: params.get("operation") ?? undefined,
    budget: params.get("budget") ?? undefined,
    room: params.get("room") ?? undefined,
  };
  const set = (key: keyof Filters, v?: string) => {
    const next = new URLSearchParams(params.toString());
    if (v) next.set(key, v);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const uniq = <T,>(xs: T[]) => [...new Set(xs)];
  const lights = uniq(products.flatMap((p) => p.light));
  const ops = uniq(products.flatMap((p) => p.operations)).filter((o) => o === "cordless" || o === "motorized");
  const budgets = uniq(products.map((p) => p.budget)).sort();
  const rooms = uniq(products.flatMap((p) => p.rooms));
  const shown = apply(products, f);
  const any = Object.values(f).some(Boolean);

  return (
    <div>
      <div className="no-scrollbar -mx-5 mb-8 flex items-center gap-4 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
        <ChipGroup label="Light control" value={f.light} onChange={(v) => set("light", v)} options={lights.map((l) => ({ value: l, label: lightLabels[l] }))} />
        <span aria-hidden className="h-6 w-px shrink-0 bg-sand" />
        <ChipGroup label="Operation" value={f.operation} onChange={(v) => set("operation", v)} options={ops.map((o) => ({ value: o, label: opLabels[o] }))} />
        <span aria-hidden className="h-6 w-px shrink-0 bg-sand" />
        <ChipGroup label="Budget" value={f.budget} onChange={(v) => set("budget", v)} options={budgets.map((b) => ({ value: String(b), label: budgetLabel(b, country) }))} />
        <label className="relative shrink-0">
          <span className="sr-only">Room</span>
          <select
            value={f.room ?? ""}
            onChange={(e) => set("room", e.target.value || undefined)}
            className="h-10 appearance-none rounded-full bg-paper pr-8 pl-4 text-sm font-medium ring-1 ring-sand"
          >
            <option value="">Any room</option>
            {rooms.map((r) => (
              <option key={r} value={r}>{roomLabels[r]}</option>
            ))}
          </select>
          <span aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-xs">▾</span>
        </label>
        {any && (
          <button type="button" onClick={() => router.replace(pathname, { scroll: false })} className="h-10 shrink-0 px-2 text-sm font-medium text-olive underline-offset-4 hover:underline">
            Clear
          </button>
        )}
      </div>
      <p className="sr-only" role="status">{shown.length} products shown</p>
      {shown.length ? (
        <ProductGrid products={shown} country={country} />
      ) : (
        <p className="rounded-[var(--radius-card)] bg-paper p-10 text-center text-stone ring-1 ring-sand">
          Nothing matches all of those. <button type="button" className="font-medium text-olive underline" onClick={() => router.replace(pathname, { scroll: false })}>Clear filters</button>
        </p>
      )}
    </div>
  );
}
