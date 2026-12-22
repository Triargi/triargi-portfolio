"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CountUpProps = {
  value: string;
  className?: string;
  /** Count length in ms */
  duration?: number;
  /** Wait before counting, in ms */
  delay?: number;
};

const NUMBER = /\d[\d,]*(?:\.\d+)?/;

/** Formats progress 0–1 of the number inside `value`, keeping its commas, decimals and symbols. */
function valueAt(value: string, progress: number) {
  const match = value.match(NUMBER);
  if (!match || progress >= 1) return value;

  const raw = match[0];
  const decimals = raw.split(".")[1]?.length ?? 0;
  const current = parseFloat(raw.replace(/,/g, "")) * progress;
  const formatted = current.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: raw.includes(","),
  });
  return value.replace(raw, formatted);
}

export function CountUp({ value, className = "", duration = 1400, delay = 0 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (!inView || reduced) return;

    let frame = 0;
    const startTime = performance.now() + delay;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - startTime) / duration));
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, duration, delay]);

  if (reduced) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  // The hidden copy holds the final width so nothing shifts while counting.
  return (
    <span
      ref={ref}
      data-value={value}
      className={`inline-grid tabular-nums before:invisible before:col-start-1 before:row-start-1 before:content-[attr(data-value)] ${className}`}
    >
      <span className="col-start-1 row-start-1">{valueAt(value, progress)}</span>
    </span>
  );
}
