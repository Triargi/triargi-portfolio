"use client";

import type { ReactElement } from "react";
import { motion } from "framer-motion";
import { awards, type AwardCategory } from "@/data/resumeData";
import { SectionReveal } from "./SectionReveal";
import { GlowCard } from "./motion/GlowCard";
import { EASE_CINEMATIC } from "@/lib/motion";

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 6H4a1 1 0 00-1 1v1a3 3 0 003 3M17 6h3a1 1 0 011 1v1a3 3 0 01-3 3" strokeLinecap="round" />
    </svg>
  );
}

function SpeakingIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M12 14v3M8 10v4a4 4 0 008 0v-4" strokeLinecap="round" />
      <rect x="9" y="3" width="6" height="7" rx="3" />
      <path d="M5 10H4a2 2 0 00-2 2v1a2 2 0 002 2h1M19 10h1a2 2 0 012 2v1a2 2 0 01-2 2h-1" strokeLinecap="round" />
      <path d="M12 17v2" strokeLinecap="round" />
    </svg>
  );
}

function CertificateIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M7 4h10v12H7z" strokeLinejoin="round" />
      <path d="M9 8h6M9 11h4" strokeLinecap="round" />
      <path d="M9 20l3-2 3 2v-4H9v4z" strokeLinejoin="round" />
    </svg>
  );
}

function EducationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M3 9.5 12 4l9 5.5-9 5.5-9-5.5z" strokeLinejoin="round" />
      <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 9.5V15" strokeLinecap="round" />
    </svg>
  );
}

const CATEGORY_ICONS: Record<AwardCategory, () => ReactElement> = {
  award: TrophyIcon,
  speaking: SpeakingIcon,
  program: CertificateIcon,
  education: EducationIcon,
};

export function Awards() {
  return (
    <section id="awards" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">
            Recognition
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Recognition &amp; Credentials
          </h2>
        </SectionReveal>

        <div className="mt-12 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((award, i) => {
            const Icon = CATEGORY_ICONS[award.category];

            return (
              <GlowCard
                key={award.title}
                glowColor="cyan"
                dataCursor="card-subtle"
                className="h-full rounded-2xl"
              >
                <motion.article
                  className="group glass-card flex h-full items-start gap-3.5 rounded-2xl p-6"
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.55, ease: EASE_CINEMATIC }}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent-cyan/20 bg-accent-cyan/[0.06] text-accent-cyan transition-colors duration-300 group-hover:border-accent-cyan/35 group-hover:bg-accent-cyan/[0.1]">
                    <Icon />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-block w-fit rounded-full border border-border/70 bg-background/35 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted/70">
                      {award.categoryLabel}
                    </span>
                    <h3 className="mt-1.5 line-clamp-2 font-heading text-sm font-semibold leading-snug">
                      {award.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-snug text-muted">{award.org}</p>
                    {award.year ? (
                      <p className="mt-1 font-mono text-[10px] text-accent-cyan/80">{award.year}</p>
                    ) : null}
                  </div>
                </motion.article>
              </GlowCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
