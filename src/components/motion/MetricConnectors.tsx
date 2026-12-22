"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_CINEMATIC } from "@/lib/motion";

/**
 * Curved HUD lines from portrait perimeter → metric badge anchors.
 * ViewBox 0–100 maps to hero-visual-composition; paths avoid face center (~44–56, 28–58).
 */
const CONNECTORS = [
  { d: "M 40 26 Q 24 14 8 11", opacity: 0.6 },
  { d: "M 60 26 Q 76 14 92 11", opacity: 0.56 },
  { d: "M 38 70 Q 20 74 5 77", opacity: 0.6 },
  { d: "M 62 76 Q 80 82 97 87", opacity: 0.52 },
  { d: "M 58 51 Q 74 44 93 50", opacity: 0.5 },
] as const;

type MetricConnectorsProps = {
  baseDelay?: number;
};

export function MetricConnectors({ baseDelay = 0 }: MetricConnectorsProps) {
  const reduced = useReducedMotion();

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-10 hidden overflow-visible lg:block"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="metric-connector-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(0, 194, 255, 0.55)" />
          <stop offset="100%" stopColor="rgba(107, 231, 255, 0.4)" />
        </linearGradient>
      </defs>

      {CONNECTORS.map((line, i) => {
        const delay = baseDelay + 0.55 + i * 0.1;
        const end = line.d.split(" ").slice(-2).join(" ");
        const [ex, ey] = end.split(" ").map(Number);

        return (
          <g key={i}>
            <motion.path
              d={line.d}
              fill="none"
              stroke="url(#metric-connector-grad)"
              strokeWidth={0.22}
              strokeLinecap="round"
              initial={reduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: line.opacity }}
              transition={{
                pathLength: { duration: 1.15, delay, ease: EASE_CINEMATIC },
                opacity: { duration: 0.8, delay, ease: "easeOut" },
              }}
            />
            <motion.circle
              cx={ex}
              cy={ey}
              r={0.55}
              fill="rgba(0, 194, 255, 0.35)"
              initial={reduced ? false : { opacity: 0, scale: 0 }}
              animate={{ opacity: line.opacity + 0.08, scale: 1 }}
              transition={{ duration: 0.45, delay: delay + 0.85, ease: EASE_CINEMATIC }}
            />
            {!reduced && (
              <circle r={0.6} fill="rgb(107, 231, 255)" opacity={0}>
                <animateMotion
                  path={line.d}
                  dur="3.6s"
                  begin={`${delay + 1.4 + i * 0.7}s`}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0;0.9;0.9;0"
                  keyTimes="0;0.15;0.75;1"
                  dur="3.6s"
                  begin={`${delay + 1.4 + i * 0.7}s`}
                  repeatCount="indefinite"
                />
              </circle>
            )}
          </g>
        );
      })}
    </svg>
  );
}
