"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { Media } from "@/components/ui/Media";
import type { Location, Project } from "@/lib/content/types";
import { roomLabels } from "@/lib/content/site";
import { cn } from "@/lib/cn";

const categoryLabels: Record<string, string> = {
  blinds: "Blinds",
  shades: "Shades",
  shutters: "Shutters",
  curtains: "Curtains",
};

export function GalleryGrid({ projects, cities, base }: { projects: Project[]; cities: Location[]; base: string }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const category = params.get("category");
  const room = params.get("room");
  const city = params.get("city");
  const openId = params.get("p");
  const dialogRef = useRef<HTMLDivElement>(null);

  const setParam = (k: string, v: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (v) next.set(k, v);
    else next.delete(k);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const shown = projects.filter(
    (p) => (!category || p.category === category) && (!room || p.room === room) && (!city || p.locationId === city),
  );
  const open = projects.find((p) => p.id === openId);

  useEffect(() => {
    if (!open) return;
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setParam("p", null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const chip = (on: boolean) =>
    cn("h-10 shrink-0 rounded-full px-4 text-sm font-medium ring-1 transition-colors", on ? "bg-ink text-linen ring-ink" : "bg-paper ring-sand hover:ring-stone/40");

  return (
    <>
      <div className="no-scrollbar -mx-5 mb-8 flex items-center gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
        <button type="button" className={chip(!category)} aria-pressed={!category} onClick={() => setParam("category", null)}>All</button>
        {Object.entries(categoryLabels).map(([id, l]) => (
          <button key={id} type="button" className={chip(category === id)} aria-pressed={category === id} onClick={() => setParam("category", category === id ? null : id)}>
            {l}
          </button>
        ))}
        <span aria-hidden className="mx-1 h-6 w-px shrink-0 bg-sand" />
        <select aria-label="Room" value={room ?? ""} onChange={(e) => setParam("room", e.target.value || null)} className="h-10 shrink-0 rounded-full bg-paper px-4 text-sm font-medium ring-1 ring-sand">
          <option value="">Any room</option>
          {Object.entries(roomLabels).map(([id, l]) => <option key={id} value={id}>{l}</option>)}
        </select>
        <select aria-label="City" value={city ?? ""} onChange={(e) => setParam("city", e.target.value || null)} className="h-10 shrink-0 rounded-full bg-paper px-4 text-sm font-medium ring-1 ring-sand">
          <option value="">All cities</option>
          {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      <p className="sr-only" role="status">{shown.length} projects</p>
      <motion.div layout className="columns-2 gap-4 md:columns-3 md:gap-6">
        <AnimatePresence initial={false}>
          {shown.map((p) => (
            <motion.button
              layout
              key={p.id}
              type="button"
              onClick={() => setParam("p", p.id)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="group mb-4 block w-full break-inside-avoid text-left md:mb-6"
            >
              <Media
                slot={p.slot}
                alt={p.title}
                className={cn("rounded-[var(--radius-card)] transition-transform duration-500 group-hover:scale-[0.985]", p.orientation === "portrait" ? "aspect-[2/3]" : "aspect-[3/2]")}
                sizes="(min-width:768px) 33vw, 50vw"
              />
              <span className="mt-2 block text-sm text-stone">{p.title}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      {!shown.length && <p className="py-16 text-center text-stone">No projects match yet.</p>}

      <AnimatePresence>
        {open && (
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-night/85 p-4 outline-none backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setParam("p", null)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-4xl overflow-hidden rounded-[1.75rem] bg-paper"
              onClick={(e) => e.stopPropagation()}
            >
              <Media slot={open.slot} alt={open.title} className={open.orientation === "portrait" ? "aspect-[4/5] max-h-[70svh] w-full" : "aspect-[3/2]"} sizes="900px" />
              <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <p className="font-semibold">{open.title}</p>
                  <p className="text-sm text-stone">
                    {categoryLabels[open.category]} · {roomLabels[open.room]} · {cities.find((c) => c.id === open.locationId)?.name ?? ""}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href={`${base}/${open.category}/${open.product}`} className="inline-flex h-11 items-center gap-1.5 rounded-full bg-olive px-5 text-sm font-medium text-white">
                    Shop this look <ArrowRight className="size-4" aria-hidden />
                  </Link>
                  <button type="button" onClick={() => setParam("p", null)} className="flex size-11 items-center justify-center rounded-full ring-1 ring-sand" aria-label="Close">
                    <X className="size-5" aria-hidden />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
