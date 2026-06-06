"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { caseStudies } from "@/data/resumeData";
import { SectionReveal } from "./SectionReveal";
import { GlowCard } from "./motion/GlowCard";
import { EASE_CINEMATIC } from "@/lib/motion";

function MiniChart({ type }: { type: "line" | "bar" | "funnel" }) {
  if (type === "line") {
    return (
      <svg viewBox="0 0 120 60" className="h-14 w-28 opacity-60">
        <motion.path
          d="M0 50 L20 40 L40 45 L60 25 L80 30 L100 15 L120 20"
          fill="none"
          stroke="#00C2FF"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE_CINEMATIC }}
        />
      </svg>
    );
  }
  if (type === "bar") {
    return (
      <svg viewBox="0 0 120 60" className="h-14 w-28 opacity-60">
        {[15, 30, 45, 25, 50, 35].map((h, i) => (
          <motion.rect
            key={i}
            x={i * 20 + 5}
            y={60 - h}
            width="12"
            height={h}
            rx="2"
            fill="#6BE7FF"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.45, ease: EASE_CINEMATIC }}
            style={{ transformOrigin: "bottom" }}
          />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 60" className="h-14 w-28 opacity-60">
      <motion.path
        d="M10 10 L110 10 L90 55 L30 55 Z"
        fill="none"
        stroke="#B6FF3B"
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
      />
      <motion.path
        d="M25 22 L95 22 L80 48 L40 48 Z"
        fill="none"
        stroke="#00C2FF"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2, ease: EASE_CINEMATIC }}
      />
    </svg>
  );
}

export function CaseStudies() {
  const [active, setActive] = useState(0);

  return (
    <section id="case-studies" className="section-padding relative bg-soft-bg">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">Case Studies</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Impact in Action</h2>
          <p className="mt-4 max-w-2xl text-muted">
            Problem → Action → Result frameworks from real growth and product operations work.
          </p>
        </SectionReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((study, i) => (
            <GlowCard
              key={study.id}
              tilt
              tiltIntensity={4}
              glowColor={active === i ? "lime" : "cyan"}
              dataCursor="card"
              onMouseEnter={() => setActive(i)}
              className="rounded-2xl"
            >
              <motion.article
                className="glass-card flex h-full flex-col rounded-2xl p-6 md:p-7"
                initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.1, duration: 0.65, ease: EASE_CINEMATIC }}
              >
                <div className="flex items-start justify-between">
                  <h3 className="font-heading text-lg font-semibold">{study.title}</h3>
                  <MiniChart type={study.chartType} />
                </div>

                <div className="mt-6 flex flex-1 flex-col space-y-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-accent-lime">
                      Problem
                    </span>
                    <p className="mt-1.5 text-sm text-muted">{study.problem}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-accent-cyan">
                      Action
                    </span>
                    <p className="mt-1.5 text-sm text-muted">{study.action}</p>
                  </div>
                  <motion.div
                    className={`rounded-xl border border-border bg-background/40 p-4 transition-colors duration-500 ${
                      active === i ? "border-accent-lime/30" : ""
                    }`}
                    animate={active === i ? { y: -2 } : { y: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-accent-blue">
                      Result
                    </span>
                    <p className="mt-1.5 text-sm font-medium text-foreground">{study.result}</p>
                  </motion.div>
                </div>
              </motion.article>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
