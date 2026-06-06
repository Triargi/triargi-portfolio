"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { capabilities } from "@/data/resumeData";
import { SectionReveal } from "./SectionReveal";
import { GlowCard } from "./motion/GlowCard";
import { EASE_CINEMATIC } from "@/lib/motion";

function AnimatedIcon({ children, color }: { children: ReactNode; color: string }) {
  return (
    <motion.div
      className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
      style={{ background: `${color}15`, color }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <motion.div
        initial={{ opacity: 0.7 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

const icons: Record<string, ReactNode> = {
  growth: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
      <motion.rect
        x="3" y="3" width="18" height="18" rx="2"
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
  data: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
      <path d="M4 19V5M4 19h16" strokeLinecap="round" />
      {[12, 8, 14].map((h, i) => (
        <motion.rect
          key={i}
          x={7 + i * 5}
          y={19 - h}
          width="3"
          height={h}
          rx="0.5"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.1, duration: 0.4, ease: EASE_CINEMATIC }}
          style={{ transformOrigin: "bottom" }}
        />
      ))}
    </svg>
  ),
  execution: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
      <motion.circle cx="12" cy="6" r="2.5" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} />
      <motion.circle cx="5" cy="18" r="2.5" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} />
      <motion.circle cx="19" cy="18" r="2.5" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} />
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

function CapabilityCard({
  cap,
  index,
}: {
  cap: (typeof capabilities)[0];
  index: number;
}) {
  return (
    <GlowCard tilt tiltIntensity={6} glowColor="cyan" dataCursor="card" className="rounded-2xl">
      <motion.div
        className="glass-card relative overflow-hidden rounded-2xl p-6 md:p-8"
        initial={{ opacity: 0, y: 36, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ delay: index * 0.08, duration: 0.65, ease: EASE_CINEMATIC }}
      >
        <AnimatedIcon color={cap.color}>{icons[cap.id]}</AnimatedIcon>
        <h3 className="font-heading text-lg font-semibold text-foreground">{cap.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-foreground/85">
          {cap.description}
        </p>
        <div
          className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
          style={{ background: cap.color }}
        />
      </motion.div>
    </GlowCard>
  );
}

export function CapabilityCards() {
  return (
    <section id="about" className="section-padding relative bg-soft-bg">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">What I Do</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Capabilities that drive measurable growth
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            From strategy to execution — building systems that connect business goals with
            product, data, and cross-functional delivery.
          </p>
        </SectionReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {capabilities.map((cap, i) => (
            <CapabilityCard key={cap.id} cap={cap} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
