import { cn } from "@/lib/cn";

const SLATS = "linear-gradient(180deg,#000 0 40%,transparent 40% 46%,#000 46% 60%,transparent 60% 66%,#000 66%)";

/**
 * Type-only wordmark: "MVP" with two slat cuts (light through a blind), a brass
 * hairline, then "WINDOW STUDIO". `tone="light"` is for dark backgrounds.
 */
export function Wordmark({
  className,
  stacked,
  tone = "dark",
}: {
  className?: string;
  stacked?: boolean;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  const mvp = (
    <span
      className={cn(
        "font-display leading-[0.8] font-semibold tracking-[-0.035em]",
        light ? "text-linen" : "text-olive",
        stacked ? "text-[4rem]" : "text-[2.6rem] md:text-[3rem] xl:text-[3.6rem]",
      )}
      style={{ WebkitMaskImage: SLATS, maskImage: SLATS }}
    >
      MVP
    </span>
  );
  const words = (
    <span
      className={cn(
        "flex font-semibold tracking-[0.22em] uppercase",
        light ? "text-linen/85" : "text-ink/80",
        stacked ? "gap-2 text-sm" : "flex-col text-[11px] leading-[1.35] md:text-[13px] xl:text-[15px]",
      )}
    >
      <span>Window</span>
      <span>Studio</span>
    </span>
  );

  if (stacked) {
    return (
      <span className={cn("inline-flex flex-col items-start gap-3", className)}>
        {mvp}
        <span aria-hidden className="h-px w-12 bg-brass" />
        {words}
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-3 md:gap-3.5", className)}>
      {mvp}
      <span aria-hidden className="h-9 w-[1.5px] bg-brass md:h-11 xl:h-12" />
      {words}
    </span>
  );
}
