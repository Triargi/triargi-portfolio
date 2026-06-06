"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE_CINEMATIC, staggerContainer, staggerItem } from "@/lib/motion";
import type { ReactNode } from "react";

type StaggerTextProps = {
  segments: { text: string; highlight?: boolean }[];
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "p" | "span";
};

export function StaggerText({
  segments,
  className = "",
  delay = 0,
  as: Tag = "span",
}: StaggerTextProps) {
  const reduced = useReducedMotion();
  const words = segments.flatMap((seg) =>
    seg.text.split(" ").map((word) => ({ word, highlight: seg.highlight }))
  );

  if (reduced) {
    return (
      <Tag className={className}>
        {segments.map((seg, i) =>
          seg.highlight ? (
            <span key={i} className="text-gradient-cyan">
              {seg.text}
            </span>
          ) : (
            <span key={i}>{seg.text}</span>
          )
        )}
      </Tag>
    );
  }

  return (
    <motion.span
      className={`inline ${className}`}
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      transition={{ delayChildren: delay }}
    >
      <Tag className="inline">
        {words.map(({ word, highlight }, i) => (
          <motion.span
            key={`${word}-${i}`}
            variants={staggerItem}
            className="inline-block mr-[0.28em] last:mr-0"
            style={{ willChange: "transform, opacity, filter" }}
          >
            {highlight ? <span className="text-gradient-cyan">{word}</span> : word}
          </motion.span>
        ))}
      </Tag>
    </motion.span>
  );
}

export function BlurReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, delay, ease: EASE_CINEMATIC }}
    >
      {children}
    </motion.div>
  );
}
