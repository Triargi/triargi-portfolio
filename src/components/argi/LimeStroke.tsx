"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

type LimeStrokeProps = {
  d: string;
  className?: string;
  viewBox?: string;
  strokeWidth?: number;
  delay?: number;
  triggerOnView?: boolean;
};

export function LimeStroke({
  d,
  className = "",
  viewBox = "0 0 200 16",
  strokeWidth = 6,
  delay = 0,
  triggerOnView = false,
}: LimeStrokeProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const wrapRef = useRef<SVGSVGElement>(null);
  const inView = useInView(wrapRef, { once: true, margin: "-10% 0px" });
  const [len, setLen] = useState(0);

  useEffect(() => {
    if (pathRef.current) {
      setLen(pathRef.current.getTotalLength());
    }
  }, [d]);

  const shouldAnimate = triggerOnView ? inView && len > 0 : len > 0;

  return (
    <svg ref={wrapRef} viewBox={viewBox} className={className}>
      <motion.path
        ref={pathRef}
        d={d}
        fill="none"
        stroke="#CCFF00"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={len || 1}
        initial={{ strokeDashoffset: len || 1 }}
        animate={shouldAnimate ? { strokeDashoffset: 0 } : { strokeDashoffset: len || 1 }}
        transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
