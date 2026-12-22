"use client";

import Link from "next/link";
import { handleHashLinkClick } from "@/lib/scroll-nav";
import { motion, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { CountUp } from "./motion/CountUp";
import { EASE_CINEMATIC } from "@/lib/motion";

export type MetricPosition = {
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
};

type MetricBadgeProps = {
  value: string;
  label: string;
  tooltip?: string;
  href?: string;
  position: MetricPosition;
  delay?: number;
  floatDuration?: number;
  floatRange?: number;
  parallaxFactor?: number;
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
  parallax?: boolean;
  className?: string;
};

function MetricContent({
  value,
  label,
  countDelay,
}: {
  value: string;
  label: string;
  countDelay: number;
}) {
  return (
    <div className="relative z-[1] flex flex-col gap-0.5">
      <span className="metric-badge__value font-heading text-[15px] font-bold leading-none tracking-tight text-white/95">
        <CountUp value={value} delay={countDelay * 1000} />
      </span>
      <span className="metric-badge__label font-mono text-[10px] font-medium uppercase leading-tight tracking-[0.12em] text-accent-cyan/75">
        {label}
      </span>
    </div>
  );
}

function MetricBadgeChrome() {
  return (
    <>
      <span className="metric-badge__texture" aria-hidden />
      <span className="metric-badge__sweep" aria-hidden />
    </>
  );
}

export function MetricBadge({
  value,
  label,
  tooltip,
  href,
  position,
  delay = 0,
  floatDuration = 6,
  floatRange = 3,
  parallaxFactor = 4,
  mouseX,
  mouseY,
  parallax = false,
  className = "",
}: MetricBadgeProps) {
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const hoverEnabled = isDesktop && !reduced;
  const fallbackX = useMotionValue(0);
  const fallbackY = useMotionValue(0);
  const sourceX = mouseX ?? fallbackX;
  const sourceY = mouseY ?? fallbackY;
  const px = useTransform(sourceX, [-1, 1], [-parallaxFactor, parallaxFactor]);
  const py = useTransform(
    sourceY,
    [-1, 1],
    [-parallaxFactor * 0.65, parallaxFactor * 0.65]
  );

  const badge = (
    <motion.div
      className="metric-badge group/metric relative overflow-hidden"
      animate={reduced ? {} : { y: [-floatRange, floatRange, -floatRange] }}
      transition={{
        duration: floatDuration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay * 0.8,
      }}
    >
      <MetricBadgeChrome />
      <MetricContent value={value} label={label} countDelay={0.7 + delay} />
      {tooltip && (
        <span
          className="pointer-events-none absolute left-1/2 top-[calc(100%+0.5rem)] z-30 w-max max-w-[180px] -translate-x-1/2 translate-y-1 rounded-lg border border-accent-cyan/20 bg-background/95 px-2.5 py-1.5 text-center font-mono text-[10px] leading-snug tracking-wide text-muted opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.4)] backdrop-blur-md transition duration-300 group-hover/metric:translate-y-0 group-hover/metric:opacity-100"
          role="tooltip"
        >
          {tooltip}
        </span>
      )}
    </motion.div>
  );

  return (
    <motion.div
      className={`absolute z-20 hidden lg:block ${className}`}
      style={{
        ...position,
        x: parallax && !reduced ? px : 0,
        y: parallax && !reduced ? py : 0,
      }}
      initial={reduced ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6 + delay, duration: 0.55, ease: EASE_CINEMATIC }}
      whileHover={
        hoverEnabled
          ? {
              y: -4,
              scale: 1.01,
              transition: { type: "spring", stiffness: 420, damping: 28 },
            }
          : undefined
      }
    >
      {href ? (
        <Link
          href={href}
          className="block cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label={`${value} ${label}, ${tooltip ?? "View case studies"}`}
          onClick={(e) => {
            if (href.startsWith("#")) handleHashLinkClick(e, href);
          }}
        >
          {badge}
        </Link>
      ) : (
        badge
      )}
    </motion.div>
  );
}

export function MetricChip({
  value,
  label,
  tooltip,
  href,
  delay = 0,
  compact = false,
  className = "",
}: {
  value: string;
  label: string;
  tooltip?: string;
  href?: string;
  delay?: number;
  compact?: boolean;
  className?: string;
}) {
  const inner = (
    <motion.div
      className={`metric-badge h-full w-full ${compact ? "metric-badge--chip" : ""} ${className}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 + delay, duration: 0.45, ease: EASE_CINEMATIC }}
      whileTap={{ scale: 0.97 }}
    >
      <MetricContent value={value} label={label} countDelay={0.5 + delay} />
      {tooltip && !compact && (
        <span className="mt-1 block font-mono text-[10px] leading-tight text-muted/80">
          {tooltip}
        </span>
      )}
    </motion.div>
  );

  if (href) {
    return (
      <Link
        href={href}
        title={compact ? tooltip : undefined}
        className="block shrink-0 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50"
        onClick={(e) => {
          if (href.startsWith("#")) handleHashLinkClick(e, href);
        }}
      >
        {inner}
      </Link>
    );
  }

  return inner;
}
