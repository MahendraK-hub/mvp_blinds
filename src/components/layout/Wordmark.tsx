import { cn } from "@/lib/cn";

/** Type-only wordmark; two slat cuts through "MVP" read as light through a blind. */
export function Wordmark({ className, stacked }: { className?: string; stacked?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3 leading-none", stacked && "flex-col items-start gap-2", className)}>
      <span
        className={cn(
          "font-display font-semibold tracking-[-0.03em]",
          stacked ? "text-[2.75rem]" : "text-[2rem] md:text-[2.4rem]",
        )}
        style={{
          WebkitMaskImage:
            "linear-gradient(180deg,#000 0 40%,transparent 40% 46%,#000 46% 60%,transparent 60% 66%,#000 66%)",
          maskImage:
            "linear-gradient(180deg,#000 0 40%,transparent 40% 46%,#000 46% 60%,transparent 60% 66%,#000 66%)",
        }}
      >
        MVP
      </span>
      <span className={cn("font-medium tracking-[0.18em] uppercase opacity-80", stacked ? "text-sm" : "text-xs md:text-[13px]")}>
        Window Studio
      </span>
    </span>
  );
}
