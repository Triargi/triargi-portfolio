"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { capabilities, capabilityFrameworkSteps } from "@/data/resumeData";
import { SectionReveal } from "./SectionReveal";
import { GlowCard } from "./motion/GlowCard";
import { EASE_CINEMATIC, staggerItemFade } from "@/lib/motion";

function AnimatedIcon({ children }: { children: ReactNode }) {
  return (
    <div className="capability-card__icon flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] text-accent-cyan">
      <motion.div
        initial={{ opacity: 0.75 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {children}
      </motion.div>
    </div>
  );
}

const icons: Record<string, ReactNode> = {
  campaign: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <motion.path
        d="M3 17l6-6 4 4 8-10"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE_CINEMATIC }}
      />
      <motion.path
        d="M17 5h4v4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.5, ease: EASE_CINEMATIC }}
      />
    </svg>
  ),
  product: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <motion.rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
      />
      <motion.path
        d="M3 9h18M9 21V9"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3, ease: EASE_CINEMATIC }}
      />
    </svg>
  ),
  analytics: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M4 19V5M4 19h16" strokeLinecap="round" />
      {[12, 8, 14].map((h, i) => (
        <motion.rect
          key={i}
          x={7 + i * 5}
          y={19 - h}
          width="3"
          height={h}
          rx="0.5"
          className={i === 1 ? "capability-icon__bar-hint" : undefined}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.1, duration: 0.4, ease: EASE_CINEMATIC }}
          style={{ transformOrigin: "bottom" }}
        />
      ))}
    </svg>
  ),
  tools: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <motion.circle
        cx="12"
        cy="6"
        r="2.5"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      />
      <motion.circle
        cx="5"
        cy="18"
        r="2.5"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      />
      <motion.circle
        cx="19"
        cy="18"
        r="2.5"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      />
      <motion.path
        d="M12 8.5v3M9.5 14l-3 2M14.5 14l3 2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.35, ease: EASE_CINEMATIC }}
      />
    </svg>
  ),
};

function FrameworkPipeline() {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className="capability-framework mt-8 flex flex-wrap items-center gap-2">
        {capabilityFrameworkSteps.map((item) => (
          <span key={item.step} className="capability-framework__chip">
            <span className="capability-framework__step-num">{item.step}</span>
            {item.label}
          </span>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      className="capability-framework mt-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
      }}
    >
      <div className="capability-framework__track">
        {capabilityFrameworkSteps.map((item, i) => (
          <motion.div
            key={item.step}
            className="capability-framework__item"
            variants={staggerItemFade}
          >
            <span className="capability-framework__chip">
              <span className="capability-framework__step-num">{item.step}</span>
              {item.label}
            </span>
            {i < capabilityFrameworkSteps.length - 1 && (
              <span className="capability-framework__connector" aria-hidden>
                <span className="capability-framework__connector-line" />
                <span className="capability-framework__connector-arrow">→</span>
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function CapabilityCard({
  cap,
  index,
}: {
  cap: (typeof capabilities)[0];
  index: number;
}) {
  const reduced = useReducedMotion();

  return (
    <GlowCard
      tilt
      tiltIntensity={4}
      glowColor="cyan"
      dataCursor="card-subtle"
      className="capability-card-wrap h-full rounded-2xl"
    >
      <motion.div
        className="capability-card glass-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-5 md:p-6"
        initial={reduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ delay: 0.15 + index * 0.08, duration: 0.6, ease: EASE_CINEMATIC }}
      >
        <div className="capability-card__sheen" aria-hidden />
        <div className="capability-card__pattern" aria-hidden />
        <div className="capability-card__corner-glow" aria-hidden />

        <span className="capability-card__number font-mono text-[10px] font-medium tracking-[0.2em] text-accent-cyan/45">
          {cap.step}
        </span>

        <div className="mt-3 flex items-start gap-3">
          <AnimatedIcon>{icons[cap.id]}</AnimatedIcon>
          <div className="min-w-0 flex-1">
            <h3 className="font-heading text-base font-semibold leading-snug text-foreground md:text-[1.05rem]">
              {cap.title}
            </h3>
          </div>
        </div>

        <p className="capability-card__copy mt-3 flex-1 text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-foreground/82">
          {cap.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-border/70 pt-5">
          {cap.chips.map((chip) => (
            <span key={chip} className="capability-chip">
              {chip}
            </span>
          ))}
        </div>
      </motion.div>
    </GlowCard>
  );
}

export function CapabilityCards() {
  return (
    <section id="about" className="capabilities-section section-padding relative bg-soft-bg">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">What I Do</p>
          <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold leading-tight text-balance md:text-4xl lg:max-w-[45rem]">
            How I Turn Business Problems Into Growth Systems
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            I connect strategy, product operations, data, and cross-functional execution into systems
            that help teams move from scattered initiatives to measurable outcomes.
          </p>
        </SectionReveal>

        <FrameworkPipeline />

        <div className="mt-10 grid items-stretch gap-5 sm:grid-cols-2 lg:mt-12">
          {capabilities.map((cap, i) => (
            <CapabilityCard key={cap.id} cap={cap} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
