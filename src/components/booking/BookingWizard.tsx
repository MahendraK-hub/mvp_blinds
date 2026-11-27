"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, CheckCircle2, Minus, PhoneCall, Plus, Sparkles, XCircle } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import type { Country, Location, Units } from "@/lib/content/types";
import type { LeadPayload, LeadResponse } from "@/lib/lead";
import { looksComplete, matchPostcode } from "@/lib/location";
import { roomLabels } from "@/lib/content/site";
import { cn } from "@/lib/cn";

const PRODUCT_OPTIONS = [
  { id: "blinds", label: "Blinds" },
  { id: "shades", label: "Shades" },
  { id: "shutters", label: "Shutters" },
  { id: "curtains", label: "Curtains & Drapes" },
  { id: "motorized", label: "Motorized" },
  { id: "unsure", label: "Not sure yet" },
];
const TIMES = ["09:00", "11:00", "13:00", "15:00", "17:00"];
const STEPS = ["What", "Windows", "When", "Details"] as const;
const EASE = [0.22, 1, 0.36, 1] as const;

interface Draft {
  products: string[];
  windows: number;
  rooms: string[];
  measured: boolean;
  units: Units;
  sizes: { width: string; height: string }[];
  date: string;
  time: string;
  callMe: boolean;
  name: string;
  phone: string;
  email: string;
  postcode: string;
}

const emptyDraft = (units: Units): Draft => ({
  products: [],
  windows: 3,
  rooms: [],
  measured: false,
  units,
  sizes: [],
  date: "",
  time: "",
  callMe: false,
  name: "",
  phone: "",
  email: "",
  postcode: "",
});

function nextDays(location: Location | null, n = 12) {
  const out: { iso: string; dow: string; day: string; month: string }[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    if (location && !location.hours[d.getDay()]) continue;
    if (!location && d.getDay() === 0) continue;
    out.push({
      iso: d.toISOString().slice(0, 10),
      dow: d.toLocaleDateString("en-GB", { weekday: "short" }),
      day: String(d.getDate()),
      month: d.toLocaleDateString("en-GB", { month: "short" }),
    });
  }
  return out;
}

function label12(hhmm: string, country: Country) {
  const [h] = hhmm.split(":").map(Number);
  if (country.code === "us") return `${((h + 11) % 12) + 1}${h < 12 ? "am" : "pm"}`;
  return hhmm;
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "flex min-h-14 items-center justify-between gap-3 rounded-2xl px-5 text-left text-[16px] font-medium ring-1 transition-[background-color,box-shadow,color] duration-200",
        on ? "bg-ink text-linen ring-ink" : "bg-paper ring-sand hover:ring-stone/50",
      )}
    >
      {children}
      <span className={cn("flex size-5 shrink-0 items-center justify-center rounded-full ring-1", on ? "bg-linen text-ink ring-linen" : "ring-sand")}>
        {on && <Check className="size-3.5" strokeWidth={3} aria-hidden />}
      </span>
    </button>
  );
}

function Field({
  label,
  hint,
  error,
  ...input
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string | null }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex justify-between text-sm font-medium">
        {label}
        {hint && <span className="font-normal text-stone">{hint}</span>}
      </span>
      <input
        {...input}
        aria-invalid={!!error}
        className={cn(
          "h-14 w-full rounded-2xl bg-paper px-4 text-[17px] ring-1 outline-none placeholder:text-stone/70 focus:ring-2 focus:ring-olive",
          error ? "ring-error" : "ring-sand",
        )}
      />
      {error && <span className="mt-1.5 block text-sm text-error">{error}</span>}
    </label>
  );
}

export function BookingWizard({
  country,
  cities,
  presetCityId,
}: {
  country: Country;
  cities: Location[];
  presetCityId?: string;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const storageKey = `mvp_booking_${country.code}`;

  const ctx = useMemo(() => {
    const product = params.get("product") ?? undefined;
    const samples = params.get("samples");
    return {
      product,
      category: product?.split("/")[0],
      swatch: params.get("swatch") ?? undefined,
      opacity: params.get("opacity") ?? undefined,
      operation: params.get("operation") ?? undefined,
      samples: samples && samples !== "1" ? samples.split("|").filter(Boolean) : samples === "1" ? ["Free samples requested"] : undefined,
    };
  }, [params]);

  const [draft, setDraft] = useState<Draft>(() => emptyDraft(country.units));
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let saved: Partial<Draft> = {};
    try {
      saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
    } catch {}
    const next = { ...emptyDraft(country.units), ...saved };
    const fromProduct = ctx.category && PRODUCT_OPTIONS.some((o) => o.id === ctx.category);
    if (fromProduct && !next.products.includes(ctx.category!)) next.products = [...next.products, ctx.category!];
    if (ctx.operation === "motorized" && !next.products.includes("motorized")) next.products.push("motorized");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restore autosaved draft after mount
    setDraft(next);
    if (fromProduct) setStep(1);
    setReady(true);
  }, [storageKey, country.units, ctx]);

  useEffect(() => {
    if (ready) localStorage.setItem(storageKey, JSON.stringify(draft));
  }, [draft, ready, storageKey]);

  useEffect(() => {
    if (ready) headingRef.current?.focus({ preventScroll: true });
  }, [step, ready]);

  const preset = cities.find((c) => c.id === presetCityId) ?? (cities.length === 1 ? cities[0] : null);
  const match = draft.postcode ? matchPostcode(draft.postcode, cities) : null;
  const routed = match?.location ?? preset;
  const postcodeDone = looksComplete(draft.postcode, country);
  const days = useMemo(() => (ready ? nextDays(routed) : []), [ready, routed]);
  const tzLabel = routed ? `${routed.name} time` : "local time";

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => ({ ...d, [k]: v }));
  const toggle = (k: "products" | "rooms", id: string) =>
    setDraft((d) => ({ ...d, [k]: d[k].includes(id) ? d[k].filter((x) => x !== id) : [...d[k], id] }));

  const errors = {
    name: draft.name.trim().length < 2 ? "Please add your name" : null,
    phone: draft.phone.replace(/\D/g, "").length < 7 ? "Please add a phone number" : null,
    email: draft.email && !/^\S+@\S+\.\S+$/.test(draft.email) ? "That email doesn’t look right" : null,
    postcode: !postcodeDone ? `Please add your ${country.postcodeLabel.toLowerCase()}` : null,
  };
  const valid = [
    draft.products.length > 0,
    draft.windows > 0,
    draft.callMe || (!!draft.date && !!draft.time),
    !errors.name && !errors.phone && !errors.email && !errors.postcode,
  ];

  const go = (to: number) => {
    setDir(to > step ? 1 : -1);
    setStep(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async () => {
    setSending(true);
    setError(null);
    const sizes = draft.measured
      ? draft.sizes.slice(0, draft.windows).map((s) => ({ width: Number(s.width) || 0, height: Number(s.height) || 0 }))
      : null;
    const payload: LeadPayload = {
      country: country.code,
      locationId: routed?.id ?? null,
      postcode: draft.postcode,
      products: draft.products,
      context: { product: ctx.product, swatch: ctx.swatch, opacity: ctx.opacity, operation: ctx.operation, samples: ctx.samples },
      windows: draft.windows,
      rooms: draft.rooms,
      units: draft.units,
      measurements: sizes,
      // TODO(booking): upload photos to storage and send URLs; for now only the count is sent.
      photoCount: photos.length,
      slot: draft.callMe ? "call-me" : { date: draft.date, time: draft.time, timeZone: routed?.timeZone ?? "local" },
      contact: { name: draft.name.trim(), phone: draft.phone.trim(), email: draft.email.trim() || undefined },
    };
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const data = (await res.json()) as LeadResponse;
      if (!data.ok) throw new Error(data.error);
      localStorage.removeItem(storageKey);
      const q = new URLSearchParams({ ref: data.id ?? "", ...(data.locationId ? { loc: data.locationId } : {}), ...(data.waitlist ? { waitlist: "1" } : {}) });
      if (payload.slot !== "call-me") q.set("slot", `${payload.slot.date} ${payload.slot.time}`);
      router.push(`/${country.code}/book/thanks?${q}`);
    } catch {
      setError("Something went wrong sending your booking. Please try again or call us.");
      setSending(false);
    }
  };

  const onNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      if (valid[step]) go(step + 1);
      return;
    }
    setTouched(true);
    if (valid[3]) submit();
  };

  if (!ready) return <div className="h-[520px] animate-pulse rounded-[1.75rem] bg-paper/60" aria-busy="true" />;

  const contextLine = [
    ctx.product && ctx.product.split("/").reverse().join(" ").replace(/-/g, " "),
    ctx.swatch,
    ctx.opacity,
    ctx.operation === "motorized" && "motorized",
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <form onSubmit={onNext} noValidate className="relative">
      <div className="mb-8">
        <div className="mb-3 flex items-center justify-between text-sm text-stone">
          <span>
            Step {step + 1} of {STEPS.length}
          </span>
          {routed && (
            <span>
              Booking with <strong className="font-medium text-ink">MVP {routed.name}</strong>
            </span>
          )}
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-sand" role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step + 1} aria-label="Booking progress">
          <motion.div className="h-full rounded-full bg-olive" initial={false} animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.5, ease: EASE }} />
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false} custom={dir}>
        <motion.div
          key={step}
          custom={dir}
          initial={{ opacity: 0, x: dir * 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: dir * -24 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          {step === 0 && (
            <fieldset>
              <legend className="contents">
                <h2 ref={headingRef} tabIndex={-1} className="text-h2 outline-none">What would you like?</h2>
              </legend>
              <p className="mt-2 text-stone">Pick any. We’ll bring samples of each.</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {PRODUCT_OPTIONS.map((o) => (
                  <Chip key={o.id} on={draft.products.includes(o.id)} onClick={() => toggle("products", o.id)}>
                    {o.label}
                  </Chip>
                ))}
              </div>
            </fieldset>
          )}

          {step === 1 && (
            <div>
              <h2 ref={headingRef} tabIndex={-1} className="text-h2 outline-none">How many windows?</h2>
              {contextLine && (
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm capitalize ring-1 ring-sand">
                  <Sparkles className="size-4 text-brass" aria-hidden /> {contextLine}
                </p>
              )}
              {ctx.samples && <p className="mt-2 text-sm text-stone">Samples to bring: {ctx.samples.join(", ")}</p>}
              <div className="mt-8 flex items-center gap-5">
                <button type="button" onClick={() => set("windows", Math.max(1, draft.windows - 1))} className="flex size-14 items-center justify-center rounded-full bg-paper ring-1 ring-sand hover:ring-stone/50" aria-label="Fewer windows">
                  <Minus className="size-5" aria-hidden />
                </button>
                <output className="w-16 text-center text-5xl font-semibold tabular-nums" aria-live="polite">{draft.windows}</output>
                <button type="button" onClick={() => set("windows", Math.min(40, draft.windows + 1))} className="flex size-14 items-center justify-center rounded-full bg-paper ring-1 ring-sand hover:ring-stone/50" aria-label="More windows">
                  <Plus className="size-5" aria-hidden />
                </button>
                <span className="text-stone">window{draft.windows === 1 ? "" : "s"}</span>
              </div>

              <p className="mt-10 mb-3 text-sm font-medium">Which rooms? <span className="font-normal text-stone">Optional</span></p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(roomLabels).map(([id, l]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={draft.rooms.includes(id)}
                    onClick={() => toggle("rooms", id)}
                    className={cn("h-11 rounded-full px-4 text-sm font-medium ring-1 transition-colors", draft.rooms.includes(id) ? "bg-ink text-linen ring-ink" : "bg-paper ring-sand")}
                  >
                    {l}
                  </button>
                ))}
              </div>

              <p className="mt-10 mb-3 text-sm font-medium">Measurements</p>
              <div className="grid grid-cols-2 gap-2 rounded-2xl bg-sand/60 p-1">
                {[false, true].map((m) => (
                  <button
                    key={String(m)}
                    type="button"
                    aria-pressed={draft.measured === m}
                    onClick={() => set("measured", m)}
                    className={cn("h-12 rounded-xl text-sm font-medium transition-colors", draft.measured === m ? "bg-paper shadow-sm" : "text-stone")}
                  >
                    {m ? "I have sizes" : "Measure for me"}
                  </button>
                ))}
              </div>
              {draft.measured && (
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-end gap-1 text-sm">
                    {(["in", "cm"] as Units[]).map((u) => (
                      <button key={u} type="button" aria-pressed={draft.units === u} onClick={() => set("units", u)} className={cn("h-9 rounded-full px-3", draft.units === u ? "bg-ink text-linen" : "text-stone")}>
                        {u}
                      </button>
                    ))}
                  </div>
                  {Array.from({ length: Math.min(draft.windows, 8) }).map((_, i) => (
                    <div key={i} className="grid grid-cols-[auto_1fr_auto_1fr] items-center gap-2 text-sm">
                      <span className="w-16 text-stone">Window {i + 1}</span>
                      {(["width", "height"] as const).map((dim, j) => (
                        <span key={dim} className="contents">
                          {j === 1 && <span className="text-stone">×</span>}
                          <input
                            inputMode="decimal"
                            aria-label={`Window ${i + 1} ${dim} in ${draft.units}`}
                            placeholder={dim === "width" ? `W (${draft.units})` : `H (${draft.units})`}
                            value={draft.sizes[i]?.[dim] ?? ""}
                            onChange={(e) => {
                              const sizes = [...draft.sizes];
                              sizes[i] = { ...(sizes[i] ?? { width: "", height: "" }), [dim]: e.target.value };
                              set("sizes", sizes);
                            }}
                            className="h-11 w-full rounded-xl bg-paper px-3 ring-1 ring-sand outline-none focus:ring-2 focus:ring-olive"
                          />
                        </span>
                      ))}
                    </div>
                  ))}
                  <p className="text-xs text-stone">Rough is fine — we always re-measure.</p>
                </div>
              )}

              <label className="mt-8 flex cursor-pointer items-center justify-between rounded-2xl bg-paper px-5 py-4 text-sm ring-1 ring-sand hover:ring-stone/50">
                <span>
                  <span className="font-medium">Add window photos</span> <span className="text-stone">· optional</span>
                  {photos.length > 0 && <span className="block text-stone">{photos.length} photo{photos.length > 1 ? "s" : ""} added</span>}
                </span>
                <Plus className="size-5" aria-hidden />
                <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => setPhotos(Array.from(e.target.files ?? []).slice(0, 10))} />
              </label>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 ref={headingRef} tabIndex={-1} className="text-h2 outline-none">When suits you?</h2>
              <p className="mt-2 text-stone">Times shown in {tzLabel}. Visits take about 45 minutes.</p>
              <div className={cn("transition-opacity", draft.callMe && "pointer-events-none opacity-40")} aria-disabled={draft.callMe}>
                <div role="radiogroup" aria-label="Date" className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
                  {days.map((d) => (
                    <button
                      key={d.iso}
                      type="button"
                      role="radio"
                      aria-checked={draft.date === d.iso}
                      aria-label={`${d.dow} ${d.day} ${d.month}`}
                      onClick={() => set("date", d.iso)}
                      className={cn(
                        "flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-2xl ring-1 transition-colors",
                        draft.date === d.iso ? "bg-ink text-linen ring-ink" : "bg-paper ring-sand hover:ring-stone/50",
                      )}
                    >
                      <span className="text-xs opacity-70">{d.dow}</span>
                      <span className="text-xl font-semibold">{d.day}</span>
                      <span className="text-[11px] opacity-70">{d.month}</span>
                    </button>
                  ))}
                </div>
                <div role="radiogroup" aria-label="Time" className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {TIMES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                      aria-checked={draft.time === t}
                      onClick={() => set("time", t)}
                      className={cn("h-12 rounded-xl text-[15px] font-medium ring-1 transition-colors", draft.time === t ? "bg-ink text-linen ring-ink" : "bg-paper ring-sand hover:ring-stone/50")}
                    >
                      {label12(t, country)}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                aria-pressed={draft.callMe}
                onClick={() => set("callMe", !draft.callMe)}
                className={cn("mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl text-[15px] font-medium ring-1 transition-colors", draft.callMe ? "bg-ink text-linen ring-ink" : "bg-paper ring-sand")}
              >
                <PhoneCall className="size-4" aria-hidden /> {draft.callMe ? "We’ll call you to pick a time" : "Rather we just call you?"}
              </button>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 ref={headingRef} tabIndex={-1} className="text-h2 outline-none">Last step — your details</h2>
              <p className="mt-2 text-stone">We’ll only use these to arrange your visit.</p>
              <div className="mt-8 grid gap-4">
                <Field label="Name" autoComplete="name" value={draft.name} onChange={(e) => set("name", e.target.value)} error={touched ? errors.name : null} />
                <Field label="Phone" type="tel" autoComplete="tel" inputMode="tel" value={draft.phone} onChange={(e) => set("phone", e.target.value)} error={touched ? errors.phone : null} />
                <Field label="Email" hint="Optional, for your confirmation" type="email" autoComplete="email" value={draft.email} onChange={(e) => set("email", e.target.value)} error={touched ? errors.email : null} />
                <div>
                  <Field
                    label={country.postcodeLabel}
                    autoComplete="postal-code"
                    placeholder={`e.g. ${country.postcodePlaceholder}`}
                    value={draft.postcode}
                    onChange={(e) => set("postcode", e.target.value)}
                    error={touched ? errors.postcode : null}
                  />
                  <p className="mt-2 min-h-6 text-sm" role="status" aria-live="polite">
                    {match ? (
                      <span className="inline-flex items-center gap-1.5 text-success">
                        <CheckCircle2 className="size-4" aria-hidden /> We cover {match.area} — MVP {match.location.name}
                      </span>
                    ) : postcodeDone ? (
                      <span className="inline-flex items-center gap-1.5 text-error">
                        <XCircle className="size-4" aria-hidden /> Not in our area yet — we’ll add you to the waitlist
                      </span>
                    ) : null}
                  </p>
                </div>
              </div>
              {error && <p className="mt-4 rounded-xl bg-error/10 p-3 text-sm text-error" role="alert">{error}</p>}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-sand bg-linen/90 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:static md:mt-10 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
        <div className="flex items-center gap-3">
          {step > 0 && (
            <button type="button" onClick={() => go(step - 1)} className={buttonClass("ghost", "lg", "px-4")} aria-label="Back">
              <ArrowLeft className="size-5" aria-hidden />
              <span className="hidden sm:inline">Back</span>
            </button>
          )}
          <button type="submit" disabled={(step < 3 && !valid[step]) || sending} className={buttonClass("primary", "lg", "flex-1 md:flex-none md:min-w-56")}>
            {step < 3 ? "Continue" : sending ? "Booking…" : !postcodeDone || match ? "Book my free visit" : "Join the waitlist"}
          </button>
        </div>
      </div>
    </form>
  );
}
