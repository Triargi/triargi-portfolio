"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_CINEMATIC } from "@/lib/motion";
import { handleHashLinkClick } from "@/lib/scroll-nav";

export function HeroScrollCue() {
  const reduced = useReducedMotion();

  if (reduced) return null;

  return (
    <motion.a
      href="#about"
      className="scroll-cue group absolute bottom-[5.75rem] left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex lg:bottom-[6.75rem]"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 0.65, ease: EASE_CINEMATIC }}
      aria-label="Scroll to About section"
      onClick={(e) => handleHashLinkClick(e, "#about")}
    >
      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.36em] text-muted/80 transition-colors duration-300 group-hover:text-accent-cyan/60">
        Scroll
      </span>

      <span
        className="scroll-cue__pill relative block h-10 w-[17px] overflow-hidden rounded-full border border-white/[0.1] bg-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
        aria-hidden
      >
        <motion.span
          className="absolute left-1/2 top-[5px] h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-accent-cyan/75 shadow-[0_0_8px_rgba(0,194,255,0.4)]"
          animate={{ y: [0, 20, 0], opacity: [0.55, 1, 0.45] }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: [0.42, 0, 0.58, 1],
          }}
        />
      </span>
    </motion.a>
  );
}
