"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { ReactNode, MouseEvent } from "react";
import { useTilt } from "@/hooks/useTilt";

type GlowCardProps = {
  children: ReactNode;
  className?: string;
  glowColor?: "cyan" | "lime";
  tilt?: boolean;
  tiltIntensity?: number;
  cursorLabel?: string;
  onMouseEnter?: () => void;
  dataCursor?: "card" | "card-subtle" | "link";
};

export function GlowCard({
  children,
  className = "",
  glowColor = "cyan",
  tilt = false,
  tiltIntensity = 5,
  cursorLabel,
  onMouseEnter,
  dataCursor = "card",
}: GlowCardProps) {
  const reduced = useReducedMotion();
  const { rotateX, rotateY, onMouseMove, onMouseLeave } = useTilt(tiltIntensity);

  const glowClass =
    glowColor === "lime"
      ? "group-hover:shadow-[0_0_0_1px_rgba(182,255,59,0.35),0_8px_40px_rgba(182,255,59,0.12)]"
      : "group-hover:shadow-[0_0_0_1px_rgba(0,194,255,0.35),0_8px_40px_rgba(0,194,255,0.12)]";

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (tilt) onMouseMove(e);
  };

  const handleLeave = () => {
    if (tilt) onMouseLeave();
  };

  return (
    <motion.div
      data-cursor={dataCursor}
      data-cursor-label={cursorLabel}
      className={`group relative ${className}`}
      style={
        tilt && !reduced
          ? { rotateX, rotateY, transformPerspective: 900, transformStyle: "preserve-3d" }
          : undefined
      }
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={onMouseEnter}
      whileTap={reduced ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
    >
      {/* Animated border glow on hover */}
      <div
        className={`pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${glowClass}`}
        aria-hidden
      />
      <div
        className={`pointer-events-none absolute -inset-px rounded-[inherit] bg-gradient-to-br ${
          glowColor === "lime"
            ? "from-accent-lime/20 via-transparent to-accent-lime/5"
            : "from-accent-blue/20 via-transparent to-accent-cyan/5"
        } opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
        aria-hidden
      />
      {children}
    </motion.div>
  );
}
