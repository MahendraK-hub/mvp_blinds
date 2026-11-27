"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const PREFS = ["Call", "WhatsApp", "Email"] as const;

export function ContactForm({ locationId }: { locationId: string }) {
  const [sent, setSent] = useState(false);
  const [pref, setPref] = useState<(typeof PREFS)[number]>("Call");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    // TODO(contact): POST to a lead endpoint and email the location inbox via Resend.
    console.info("[contact:stub]", { locationId, pref, ...data });
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center rounded-[1.75rem] bg-paper p-10 text-center ring-1 ring-sand" role="status">
        <CheckCircle2 className="size-10 text-success" aria-hidden />
        <p className="mt-4 text-xl font-semibold">Thanks — message received.</p>
        <p className="mt-1 text-stone">We’ll be in touch by {pref.toLowerCase()} soon.</p>
      </div>
    );
  }

  const input = "h-14 w-full rounded-2xl bg-paper px-4 text-[17px] ring-1 ring-sand outline-none focus:ring-2 focus:ring-olive";
  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label>
        <span className="mb-1.5 block text-sm font-medium">Name</span>
        <input name="name" required autoComplete="name" className={input} />
      </label>
      <label>
        <span className="mb-1.5 block text-sm font-medium">Phone</span>
        <input name="phone" type="tel" required autoComplete="tel" className={input} />
      </label>
      <label>
        <span className="mb-1.5 block text-sm font-medium">Message</span>
        <textarea name="message" rows={4} required className={cn(input, "h-auto py-3")} />
      </label>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Best way to reach you</legend>
        <div className="flex gap-2">
          {PREFS.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={pref === p}
              onClick={() => setPref(p)}
              className={cn("h-11 rounded-full px-4 text-sm font-medium ring-1", pref === p ? "bg-ink text-linen ring-ink" : "bg-paper ring-sand")}
            >
              {p}
            </button>
          ))}
        </div>
      </fieldset>
      <button type="submit" className={buttonClass("primary", "lg", "mt-2 justify-self-start")}>Send message</button>
    </form>
  );
}
