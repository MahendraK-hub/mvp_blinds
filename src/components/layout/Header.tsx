"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { buttonClass } from "@/components/ui/Button";
import { LocationList, LocationPill } from "@/components/location/LocationPill";
import { useLocation } from "@/components/location/LocationProvider";
import { cn } from "@/lib/cn";
import { Wordmark } from "./Wordmark";

export interface MenuColumn {
  name: string;
  href: string;
  items: { name: string; href: string; slot: string }[];
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Header({ menu }: { menu: MenuColumn[] }) {
  const { base, city, contactCity } = useLocation();
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [mega, setMega] = useState(false);
  const [sheet, setSheet] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 8);
    if (!mega && !sheet) setHidden(y > prev && y > 160);
  });

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMega(false);
    setSheet(false);
  }

  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
  }, [sheet]);

  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMega(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mega]);

  const contactHref = city ? `${base}/${city.slug}/contact` : "/locations";
  const links = [
    { name: "Motorized", href: `${base}/motorized` },
    { name: "Gallery", href: `${base}/gallery` },
    { name: "About", href: `${base}/about` },
    { name: "Contact", href: contactHref },
  ];
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const onDark = pathname === `${base}/motorized` && !solid && !mega;

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.3, ease: EASE }}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300",
          solid || mega ? "bg-linen/80 shadow-[0_1px_0_var(--color-sand)] backdrop-blur-xl backdrop-saturate-150" : "bg-transparent",
          onDark && "text-linen [&_a.ring-sand]:ring-white/20 [&_button.ring-sand]:ring-white/20",
        )}
        onMouseLeave={() => setMega(false)}
      >
        <div className="container-site flex h-[72px] items-center gap-4 md:h-[88px] xl:h-[100px] xl:gap-6">
          <Link href={base} className="shrink-0" aria-label="MVP Window Studio home">
            <Wordmark tone={onDark ? "light" : "dark"} />
          </Link>

          <nav aria-label="Main" className="hidden flex-1 items-center gap-1 lg:flex">
            <button
              type="button"
              aria-expanded={mega}
              aria-controls="mega-menu"
              onClick={() => setMega((m) => !m)}
              onMouseEnter={() => setMega(true)}
              className="flex h-10 items-center gap-1 rounded-full px-2.5 text-[15px] xl:px-3.5 font-medium hover:bg-black/5"
            >
              Products <ChevronDown className={cn("size-4 transition-transform duration-200", mega && "rotate-180")} aria-hidden />
            </button>
            {links.map((l) => (
              <Link
                key={l.name}
                href={l.href}
                onMouseEnter={() => setMega(false)}
                className={cn(
                  "flex h-10 items-center rounded-full px-2.5 text-[15px] font-medium hover:bg-black/5 xl:px-3.5",
                  isActive(l.href) && (onDark ? "text-brass" : "text-olive"),
                )}
              >
                {l.name}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <LocationPill className="hidden lg:block" />
            <a
              href={`tel:${contactCity.phone.e164}`}
              className="hidden size-10 items-center justify-center rounded-full ring-1 ring-sand hover:bg-white/70 xl:flex"
              aria-label={`Call ${contactCity.name}: ${contactCity.phone.display}`}
            >
              <Phone className="size-4" aria-hidden />
            </a>
            <Link href={`${base}/book`} className={buttonClass("primary", "sm", "max-lg:hidden")}>
              Book free consultation
            </Link>
            <button
              type="button"
              onClick={() => setSheet(true)}
              className="flex size-11 items-center justify-center rounded-full lg:hidden"
              aria-label="Open menu"
              aria-expanded={sheet}
            >
              <Menu className="size-6" aria-hidden />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mega && (
            <motion.div
              id="mega-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="hidden border-t border-sand bg-linen/95 backdrop-blur-xl lg:block"
            >
              <div className="container-site grid grid-cols-5 gap-8 py-8">
                {menu.map((col) => (
                  <div key={col.name}>
                    <Link href={col.href} className="group mb-3 inline-flex items-center gap-1 text-sm font-semibold">
                      {col.name}
                      <ArrowRight className="size-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
                    </Link>
                    <ul className="space-y-1">
                      {col.items.map((it) => (
                        <li key={it.href}>
                          <Link href={it.href} className="flex items-center gap-3 rounded-xl p-1.5 text-[15px] hover:bg-white">
                            <Media slot={it.slot} className="size-10 shrink-0 rounded-lg" hideLabel sizes="40px" />
                            {it.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AnimatePresence>
        {sheet && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-linen lg:hidden"
          >
            <div className="container-site flex h-[72px] items-center justify-between">
              <Wordmark />
              <button type="button" onClick={() => setSheet(false)} className="flex size-11 items-center justify-center" aria-label="Close menu">
                <X className="size-6" aria-hidden />
              </button>
            </div>
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.35, ease: EASE, delay: 0.05 }}
              className="container-site space-y-8 pt-2 pb-32"
            >
              <section aria-label="Your location" className="rounded-2xl bg-paper p-3 ring-1 ring-sand">
                <LocationList onPick={() => setSheet(false)} />
              </section>
              <nav aria-label="Mobile" className="grid gap-1">
                {menu.map((c) => (
                  <Link key={c.href} href={c.href} className="flex h-12 items-center text-2xl font-medium tracking-tight">
                    {c.name}
                  </Link>
                ))}
                <div className="my-3 h-px bg-sand" />
                {links.filter((l) => l.name !== "Motorized").map((l) => (
                  <Link key={l.name} href={l.href} className="flex h-11 items-center text-lg text-stone">
                    {l.name}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
