"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Thin gradient bar at the top of the page that fills as the visitor scrolls. */
export function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-lime"
      style={{ scaleX: reduced ? scrollYProgress : smooth }}
      aria-hidden
    />
  );
}
