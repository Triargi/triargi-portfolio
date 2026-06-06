"use client";

import { motion } from "framer-motion";
import { awards } from "@/data/resumeData";
import { SectionReveal } from "./SectionReveal";
import { GlowCard } from "./motion/GlowCard";
import { EASE_CINEMATIC } from "@/lib/motion";

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
      <motion.path
        d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4z"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
      />
      <motion.path
        d="M7 6H4a1 1 0 00-1 1v1a3 3 0 003 3M17 6h3a1 1 0 011 1v1a3 3 0 01-3 3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3, ease: EASE_CINEMATIC }}
      />
    </svg>
  );
}

export function Awards() {
  return (
    <section id="awards" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">
            Recognition
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Awards & Certifications
          </h2>
        </SectionReveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((award, i) => (
            <GlowCard key={award.title} glowColor="lime" className="rounded-2xl">
              <motion.div
                className="group glass-card flex items-start gap-4 rounded-2xl p-5"
                initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.55, ease: EASE_CINEMATIC }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent-blue/30 bg-accent-blue/10 text-accent-cyan transition-colors duration-300 group-hover:border-accent-lime/40 group-hover:text-accent-lime">
                  <TrophyIcon />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-semibold leading-snug">{award.title}</h3>
                  <p className="mt-1 text-xs text-muted">{award.org}</p>
                  {award.year && (
                    <p className="mt-1 font-mono text-[10px] text-accent-cyan">{award.year}</p>
                  )}
                </div>
              </motion.div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
