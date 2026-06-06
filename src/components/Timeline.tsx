"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { experience } from "@/data/resumeData";
import { SectionReveal } from "./SectionReveal";
import { CountUp } from "./motion/CountUp";
import { GlowCard } from "./motion/GlowCard";
import { EASE_CINEMATIC } from "@/lib/motion";

function TimelineItem({
  item,
  index,
}: {
  item: (typeof experience)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduced = useReducedMotion();

  return (
    <div ref={ref} className="relative flex gap-6 md:gap-10">
      <div className="flex flex-col items-center pt-1">
        <motion.div
          className={`relative z-10 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
            item.featured
              ? "border-accent-lime bg-accent-lime/20"
              : "border-accent-blue bg-accent-blue/20"
          }`}
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: index * 0.08, type: "spring", stiffness: 300, damping: 22 }}
        />
      </div>

      <GlowCard
        tilt={false}
        glowColor={item.featured ? "lime" : "cyan"}
        className={`mb-10 flex-1 rounded-2xl p-5 md:p-6 ${
          item.featured ? "glass-card border-accent-lime/20" : "glass-card"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, x: 28, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.65, delay: index * 0.06, ease: EASE_CINEMATIC }}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-heading text-xl font-semibold">{item.company}</h3>
              <p className="mt-1 text-sm text-accent-cyan">{item.role}</p>
            </div>
            <span className="font-mono text-xs text-muted">{item.period}</span>
          </div>

          <ul className="mt-4 space-y-2">
            {item.highlights.map((h, hi) => (
              <motion.li
                key={h}
                className="flex gap-2 text-sm text-muted"
                initial={{ opacity: 0, x: 12 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.06 + hi * 0.04 + 0.15, duration: 0.4 }}
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-blue" />
                {h}
              </motion.li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-3">
            {item.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-border bg-background/50 px-3 py-1.5"
              >
                <span className="mr-2 font-mono text-[10px] uppercase text-muted">{m.label}</span>
                <CountUp
                  value={m.value}
                  className="font-mono text-sm font-medium text-accent-lime"
                />
              </div>
            ))}
          </div>

          {!reduced && (
            <span className="mt-3 inline-block font-mono text-[10px] uppercase tracking-wider text-accent-lime opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Impact →
            </span>
          )}
        </motion.div>
      </GlowCard>
    </div>
  );
}

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const lineOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  return (
    <section id="experience" className="section-padding relative">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">Experience</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">My Journey</h2>
          <p className="mt-4 max-w-2xl text-muted">
            Five years of building growth systems at scale — from e-commerce giants to FMCG and
            retail innovators.
          </p>
        </SectionReveal>

        <div ref={containerRef} className="relative mt-14">
          {/* Track */}
          <div className="absolute left-[7px] top-0 bottom-0 hidden w-px bg-border md:block" />

          {/* Scroll-linked fill */}
          <motion.div
            className="absolute left-[7px] top-0 hidden w-px origin-top bg-gradient-to-b from-accent-blue via-accent-cyan to-accent-lime md:block"
            style={{
              height: reduced ? "100%" : lineHeight,
              opacity: reduced ? 1 : lineOpacity,
            }}
          />

          {experience.map((item, i) => (
            <TimelineItem key={item.company} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
