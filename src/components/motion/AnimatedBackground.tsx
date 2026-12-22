"use client";

import { motion } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";

type AnimatedBackgroundProps = {
  variant?: "hero" | "subtle";
  className?: string;
};

export function AnimatedBackground({ variant = "hero", className = "" }: AnimatedBackgroundProps) {
  const reduced = useHydratedReducedMotion();
  const opacity = variant === "hero" ? 0.25 : 0.12;

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {/* Slow-drifting grid */}
      <motion.div
        className="absolute inset-[-50%] grid-bg"
        style={{ opacity }}
        animate={reduced ? {} : { x: [0, 20, 0], y: [0, -15, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      {/* Data line paths */}
      <svg
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        viewBox="0 0 1200 800"
        fill="none"
      >
        <motion.path
          d="M0 520 Q200 480 400 500 T800 460 T1200 420"
          stroke="rgba(0,194,255,0.1)"
          strokeWidth="1"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M0 600 Q300 560 600 580 T1200 540"
          stroke="rgba(107,231,255,0.06)"
          strokeWidth="1"
          strokeDasharray="6 8"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M0 380 Q250 340 500 360 T1000 320 T1200 300"
          stroke="rgba(182,255,59,0.05)"
          strokeWidth="1"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Subtle scan pulse */}
      {!reduced && (
        <motion.div
          className="absolute left-0 h-px w-full bg-gradient-to-r from-transparent via-accent-cyan/20 to-transparent"
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
        />
      )}
    </div>
  );
}
