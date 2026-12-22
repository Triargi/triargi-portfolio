"use client";

import { motion } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import {
  MT_COLORS,
  MT_FRAME_PATH,
  MT_M_PATH,
  MT_STROKE_WIDTH,
  MT_T_PATH,
  MT_VIEWBOX,
} from "@/lib/mt-logo-paths";
import { EASE_CINEMATIC } from "@/lib/motion";

type DrawTiming = "default" | "boot";

const DRAW_TIMINGS = {
  default: {
    frame: { delay: 0, duration: 0.9 },
    fillDelay: 0.78,
    m: { delay: 0.42, duration: 1.05 },
    t: { delay: 1.22, duration: 0.72 },
  },
  boot: {
    frame: { delay: 0, duration: 0.45 },
    fillDelay: 0.62,
    m: { delay: 0.26, duration: 0.46 },
    t: { delay: 0.64, duration: 0.4 },
  },
} as const;

type MTLogoProps = {
  /** Render size in px (square) */
  size?: number;
  className?: string;
  /** Stroke-draw animation for loading screen */
  animate?: "none" | "draw";
  /** Draw speed preset */
  drawTiming?: DrawTiming;
  /** Ambient or pulse glow behind mark */
  glow?: boolean | "pulse";
  /** Override reduced-motion detection */
  reducedMotion?: boolean;
  /** Accessible label: omit for decorative use */
  label?: string;
};

type DrawPathProps = {
  d: string;
  delay: number;
  duration: number;
  stroke: string;
  reduced: boolean;
  fill?: string;
};

function DrawPath({ d, delay, duration, stroke, reduced, fill }: DrawPathProps) {
  return (
    <motion.path
      d={d}
      fill={fill ?? "none"}
      stroke={stroke}
      strokeWidth={MT_STROKE_WIDTH}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={reduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{
        duration: reduced ? 0 : duration,
        delay: reduced ? 0 : delay,
        ease: EASE_CINEMATIC,
      }}
      style={{ filter: "drop-shadow(0 0 4px rgba(0,194,255,0.35))" }}
    />
  );
}

function StaticMark() {
  return (
    <>
      <path
        d={MT_FRAME_PATH}
        fill={MT_COLORS.frameFill}
        stroke={MT_COLORS.frameStroke}
        strokeWidth={MT_STROKE_WIDTH}
        strokeLinejoin="round"
      />
      <path
        d={MT_M_PATH}
        fill="none"
        stroke={MT_COLORS.letterStroke}
        strokeWidth={MT_STROKE_WIDTH}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: "drop-shadow(0 0 3px rgba(0,194,255,0.3))" }}
      />
      <path
        d={MT_T_PATH}
        fill="none"
        stroke={MT_COLORS.letterStroke}
        strokeWidth={MT_STROKE_WIDTH}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: "drop-shadow(0 0 3px rgba(0,194,255,0.3))" }}
      />
    </>
  );
}

function AnimatedMark({ reduced, timing }: { reduced: boolean; timing: DrawTiming }) {
  const t = DRAW_TIMINGS[timing];
  return (
    <>
      <DrawPath
        d={MT_FRAME_PATH}
        stroke={MT_COLORS.frameStroke}
        delay={t.frame.delay}
        duration={t.frame.duration}
        reduced={reduced}
      />
      <motion.path
        d={MT_FRAME_PATH}
        fill={MT_COLORS.frameFill}
        stroke="none"
        initial={{ opacity: reduced ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduced ? 0 : t.fillDelay, duration: 0.35, ease: EASE_CINEMATIC }}
      />
      <DrawPath
        d={MT_M_PATH}
        stroke={MT_COLORS.letterStroke}
        delay={t.m.delay}
        duration={t.m.duration}
        reduced={reduced}
      />
      <DrawPath
        d={MT_T_PATH}
        stroke={MT_COLORS.letterStroke}
        delay={t.t.delay}
        duration={t.t.duration}
        reduced={reduced}
      />
    </>
  );
}

/**
 * Unified MT monogram: same geometry everywhere, size via `size` prop.
 */
export function MTLogo({
  size = 40,
  className = "",
  animate = "none",
  drawTiming = "default",
  glow = false,
  reducedMotion,
  label,
}: MTLogoProps) {
  const systemReduced = useHydratedReducedMotion();
  const reduced = reducedMotion ?? !!systemReduced;
  const isPulse = glow === "pulse" || glow === true;

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {glow && (
        <motion.div
          className="absolute inset-0 rounded-xl"
          animate={
            isPulse
              ? { opacity: [0.28, 0.72, 0.32], scale: [1, 1.1, 1] }
              : { opacity: [0.14, 0.32, 0.16] }
          }
          transition={{
            duration: isPulse ? 0.28 : 3.2,
            ease: "easeInOut",
          }}
          style={{
            background: `radial-gradient(circle, ${MT_COLORS.glow} 0%, rgba(0,194,255,0.06) 50%, transparent 72%)`,
          }}
        />
      )}
      <svg
        viewBox={MT_VIEWBOX}
        width={size}
        height={size}
        className="relative"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {animate === "draw" && !reduced ? (
          <AnimatedMark reduced={false} timing={drawTiming} />
        ) : (
          <StaticMark />
        )}
      </svg>
    </div>
  );
}
