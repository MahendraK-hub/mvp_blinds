import { cn } from "@/lib/cn";

/** Type-only wordmark; two slat cuts through "MVP" read as light through a blind. */
export function Wordmark({ className, stacked }: { className?: string; stacked?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 leading-none", stacked && "flex-col items-start gap-1.5", className)}>
      <span
        className="font-display text-[1.6rem] font-semibold tracking-[-0.03em]"
        style={{
          WebkitMaskImage:
            "linear-gradient(180deg,#000 0 40%,transparent 40% 46%,#000 46% 60%,transparent 60% 66%,#000 66%)",
          maskImage:
            "linear-gradient(180deg,#000 0 40%,transparent 40% 46%,#000 46% 60%,transparent 60% 66%,#000 66%)",
        }}
      >
        MVP
      </span>
      <span className="text-[10px] font-medium tracking-[0.18em] uppercase opacity-80">Window Studio</span>
    </span>
  );
}
