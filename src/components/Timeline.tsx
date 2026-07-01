"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { motion, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { experience } from "@/data/resumeData";
import { experienceMetaBrandSizes, heroBrandByName } from "@/data/heroBrands";
import { SectionReveal } from "./SectionReveal";
import { CountUp } from "./motion/CountUp";
import { GlowCard } from "./motion/GlowCard";
import { EASE_CINEMATIC } from "@/lib/motion";

function ExperienceMetaBrand({ company }: { company: string }) {
  const brand = heroBrandByName[company];
  if (!brand) return null;

  const size = experienceMetaBrandSizes[company] ?? { width: 116, maxHeight: 30, opacity: 0.08 };
  const brandOpacity = size.opacity ?? 0.08;

  return (
    <div
      className="pointer-events-none mt-3 flex w-full justify-end md:mt-auto md:pt-5 md:pb-1 md:pr-1"
      aria-hidden
    >
      <Image
        src={brand.logo}
        alt=""
        width={size.width}
        height={size.maxHeight}
        unoptimized
        className="experience-card-brand hidden md:block"
        style={
          {
            width: size.width,
            maxHeight: size.maxHeight,
            height: "auto",
            "--brand-opacity": brandOpacity,
          } as CSSProperties
        }
      />
    </div>
  );
}

function TimelineItem({
  item,
  index,
}: {
  item: (typeof experience)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="relative flex gap-6 md:grid md:grid-cols-[1rem_minmax(0,1fr)] md:items-start md:gap-x-12">
      <div className="flex flex-col items-center pt-1 md:w-4 md:justify-self-center">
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
        className={`relative mb-8 w-full flex-1 overflow-hidden rounded-2xl p-4 md:max-w-[58rem] md:p-5 ${
          item.featured ? "glass-card border-accent-lime/20" : "glass-card"
        }`}
      >
        <motion.div
          className="relative z-10 md:grid md:grid-cols-[minmax(0,1.85fr)_minmax(10.5rem,1fr)] md:items-stretch md:gap-x-8 lg:gap-x-10"
          initial={{ opacity: 0, x: 28, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.65, delay: index * 0.06, ease: EASE_CINEMATIC }}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-3 md:block">
              <div>
                <h3 className="font-heading text-xl font-semibold">{item.company}</h3>
                <p className="mt-0.5 text-sm text-accent-cyan">{item.role}</p>
              </div>
              <span className="font-mono text-xs text-muted md:hidden">{item.period}</span>
            </div>

            <ul className="mt-3 space-y-1.5 md:max-w-[68ch]">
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
          </div>

          <aside className="relative z-10 mt-3 flex flex-col gap-2.5 border-t border-border/40 pt-3 md:mt-0 md:h-full md:min-h-[11.5rem] md:justify-between md:gap-0 md:border-t-0 md:pt-0 md:pb-1 md:pl-5 md:pr-0.5 md:text-right md:before:pointer-events-none md:before:absolute md:before:left-0 md:before:top-3 md:before:bottom-3 md:before:w-px md:before:bg-gradient-to-b md:before:from-transparent md:before:via-[rgba(107,231,255,0.11)] md:before:to-transparent lg:min-h-[12rem] lg:pl-7 lg:pr-1">
            <div className="flex shrink-0 flex-col gap-2.5 md:items-end md:gap-3">
              <span className="hidden shrink-0 font-mono text-xs leading-relaxed text-muted md:block">
                {item.period}
              </span>

              {item.metrics.length > 0 && (
                <div className="flex flex-wrap gap-2 md:flex-col md:items-end md:gap-2">
                  {item.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg border border-border bg-background/50 px-2.5 py-1 md:min-w-[8.25rem]"
                    >
                      <span className="mr-2 font-mono text-[10px] uppercase text-muted">{m.label}</span>
                      <CountUp
                        value={m.value}
                        className="font-mono text-sm font-medium text-accent-lime"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <ExperienceMetaBrand company={item.company} />
          </aside>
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
      <div className="mx-auto max-w-4xl px-5 md:max-w-7xl md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">Experience</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Growth Systems in Practice</h2>
          <p className="mt-4 max-w-2xl text-muted">
            A career timeline across e-commerce, retail, FMCG, and performance marketing, turning
            strategy, product operations, and data into measurable business outcomes.
          </p>
        </SectionReveal>

        <div ref={containerRef} className="relative mt-14">
          {/* Track */}
          <div className="absolute left-2 top-0 bottom-0 hidden w-px bg-border md:block" />

          {/* Scroll-linked fill */}
          <motion.div
            className="absolute left-2 top-0 hidden w-px origin-top bg-gradient-to-b from-accent-blue via-accent-cyan to-accent-lime md:block"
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
