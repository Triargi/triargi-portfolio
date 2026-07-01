"use client";

import { motion, type MotionValue } from "framer-motion";

type HeroSpotlightProps = {
  x: MotionValue<number>;
  y: MotionValue<number>;
  opacity: MotionValue<number>;
};

export function HeroSpotlight({ x, y, opacity }: HeroSpotlightProps) {
  return (
    <motion.div
      className="hero-spotlight pointer-events-none absolute left-0 top-0 z-[1]"
      style={{ x, y, opacity }}
      aria-hidden
    >
      <div
        className="h-[min(540px,58vw)] w-[min(540px,58vw)] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,194,255,0.07) 0%, rgba(8,18,36,0.04) 36%, transparent 68%)",
        }}
      />
    </motion.div>
  );
}
