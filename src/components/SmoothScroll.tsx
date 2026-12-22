"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { setLenisInstance } from "@/lib/scroll-nav";

const WANTS_SMOOTH = "(pointer: fine) and (prefers-reduced-motion: no-preference)";

/** Smooth wheel scrolling for mouse users; phones keep their native scrolling. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (!window.matchMedia(WANTS_SMOOTH).matches) return;

    let cancelled = false;
    let destroy: (() => void) | undefined;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: true, duration: 1, smoothWheel: true });
      setLenisInstance(lenis);
      destroy = () => {
        setLenisInstance(null);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
