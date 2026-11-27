import { pricePromise } from "@/lib/content/site";
import { cn } from "@/lib/cn";

/** Brass-ruled line of the price promise. `onDark` is for photos and the night pages. */
export function PricePromise({ tone = "default", className }: { tone?: "default" | "onDark"; className?: string }) {
  const onDark = tone === "onDark";
  return (
    <p className={cn("flex items-start gap-3 text-[15px] leading-snug", onDark ? "text-white/90" : "text-ink", className)}>
      <span aria-hidden className="mt-0.5 h-4 w-px shrink-0 bg-brass" />
      <span className="font-medium">{pricePromise.line}</span>
    </p>
  );
}
