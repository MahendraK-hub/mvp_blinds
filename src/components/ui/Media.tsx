import Image from "next/image";
import { assetById } from "@/lib/content/assets";
import manifest from "@/lib/content/media-manifest.json";
import { cn } from "@/lib/cn";
import { VideoLoop } from "./VideoLoop";

const available = new Set<string>(manifest.files);

const PALETTES = [
  ["#E9DFD0", "#C9B79C", "#9C8A70"],
  ["#E4E0D4", "#B9B49F", "#7F806A"],
  ["#EDE3D6", "#D1B49A", "#A27F66"],
  ["#E7E2DA", "#C3BBAE", "#8E877C"],
  ["#E2E3D6", "#AEB39A", "#6E7659"],
  ["#EEE6D9", "#D6C2A2", "#B0905F"],
];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export interface MediaProps {
  slot: string;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Colour wash over the image, used by the swatch picker. */
  tint?: string;
  /** Video slots fall back to this still slot as poster. */
  posterSlot?: string;
  hideLabel?: boolean;
  dark?: boolean;
}

export function Media({ slot, alt = "", className, sizes = "100vw", priority, tint, posterSlot, hideLabel, dark }: MediaProps) {
  const asset = assetById.get(slot);
  const file = asset?.file;
  const has = file ? available.has(file) : false;
  const posterFile = posterSlot ? assetById.get(posterSlot)?.file : undefined;
  const posterSrc = posterFile && available.has(posterFile) ? `/media/${posterFile}` : undefined;

  let inner: React.ReactNode;
  if (has && asset?.kind === "video") {
    inner = <VideoLoop src={`/media/${file}`} poster={posterSrc} />;
  } else if (has) {
    inner = <Image src={`/media/${file}`} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />;
  } else if (posterSrc) {
    inner = <Image src={posterSrc} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />;
  } else {
    const [a, b, c] = dark ? ["#2A2925", "#1E1D1A", "#121211"] : PALETTES[hash(slot) % PALETTES.length];
    const angle = 120 + (hash(slot) % 60);
    inner = (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        className="absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(120% 80% at 75% 10%, rgba(255,250,240,0.55), rgba(255,250,240,0) 60%)",
            "repeating-linear-gradient(180deg, rgba(255,255,255,0.07) 0 2px, rgba(0,0,0,0) 2px 26px)",
            `linear-gradient(${angle}deg, ${a}, ${b} 55%, ${c})`,
          ].join(","),
        }}
      >
        {!hideLabel && asset && (
          <span
            className={cn(
              "absolute bottom-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-full px-2 py-0.5 font-mono text-[10px] leading-4 tracking-tight",
              dark ? "bg-white/10 text-white/60" : "bg-black/10 text-black/50",
            )}
          >
            {asset.file} · {asset.width}×{asset.height}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={cn(!/\b(absolute|fixed)\b/.test(className ?? "") && "relative", "overflow-hidden", className)}>
      {inner}
      {tint && (
        <div
          aria-hidden
          className="absolute inset-0 mix-blend-multiply transition-colors duration-500 ease-[var(--ease-soft)]"
          style={{ backgroundColor: tint, opacity: 0.55 }}
        />
      )}
    </div>
  );
}

/** Landscape slot on desktop, portrait crop on phones. */
export function ResponsiveMedia({
  slot,
  mobileSlot,
  className,
  ...rest
}: MediaProps & { mobileSlot: string }) {
  return (
    <>
      <Media slot={mobileSlot} className={cn("md:hidden", className)} {...rest} />
      <Media slot={slot} className={cn("hidden md:block", className)} {...rest} />
    </>
  );
}
