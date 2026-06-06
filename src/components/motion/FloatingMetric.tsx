"use client";

import { motion, type MotionValue, useTransform, useReducedMotion } from "framer-motion";

type FloatingMetricProps = {
  label: string;
  style: React.CSSProperties;
  delay: number;
  index: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  enabled: boolean;
};

export function FloatingMetric({
  label,
  style,
  delay,
  index,
  mouseX,
  mouseY,
  enabled,
}: FloatingMetricProps) {
  const reduced = useReducedMotion();
  const factor = 6 + index * 2;
  const parallaxX = useTransform(mouseX, [-1, 1], [-factor, factor]);
  const parallaxY = useTransform(mouseY, [-1, 1], [-factor * 0.7, factor * 0.7]);

  return (
    <motion.div
      className="absolute z-10 hidden glass-card rounded-xl px-3 py-2 lg:block"
      style={{
        ...style,
        x: enabled && !reduced ? parallaxX : 0,
        y: enabled && !reduced ? parallaxY : 0,
      }}
      initial={{ opacity: 0, scale: 0.85, filter: "blur(6px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ delay: 1.1 + delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={reduced ? {} : { y: [0, -5, 0] }}
        transition={{
          duration: 4.5 + index * 0.4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.5,
        }}
      >
        <span className="font-mono text-[10px] leading-tight text-accent-cyan md:text-xs whitespace-nowrap">
          {label}
        </span>
      </motion.div>
    </motion.div>
  );
}
