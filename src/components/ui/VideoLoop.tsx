"use client";

import { useReducedMotion } from "framer-motion";

export function VideoLoop({ src, poster }: { src: string; poster?: string }) {
  const reduce = useReducedMotion();
  return (
    <video
      className="absolute inset-0 h-full w-full object-cover"
      src={src}
      poster={poster}
      autoPlay={!reduce}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
    />
  );
}
