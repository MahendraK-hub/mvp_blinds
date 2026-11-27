"use client";

import { MotionConfig } from "framer-motion";

/** reducedMotion="user": transforms are dropped for visitors who ask for less motion; fades remain. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
