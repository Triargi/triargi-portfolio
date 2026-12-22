"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { caseStudies, type CaseStudy } from "@/data/resumeData";
import { heroBrandByName } from "@/data/heroBrands";
import { SectionReveal } from "./SectionReveal";
import { CountUp } from "./motion/CountUp";
import { GlowCard } from "./motion/GlowCard";
import { EASE_CINEMATIC } from "@/lib/motion";

function CaseStudyBrandBadge({ brandKey }: { brandKey: string }) {
  const brand = heroBrandByName[brandKey];
  if (!brand) return null;

  return (
    <div
      className="case-study-brand-badge flex h-11 w-16 shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-background/30"
      aria-hidden
    >
      <Image
        src={brand.logo}
        alt=""
        width={brand.maxWidth}
        height={brand.height}
        unoptimized
        className="h-auto max-h-6 w-auto max-w-[3.5rem] object-contain opacity-80"
        style={brand.monoFilter ? { filter: "brightness(0) invert(1)", opacity: 0.72 } : undefined}
      />
    </div>
  );
}

function CaseStudyTags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="case-study-tag">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function OutcomeGrid({
  outcomes,
  featured = false,
}: {
  outcomes: CaseStudy["outcomes"];
  featured?: boolean;
}) {
  if (featured) {
    return (
      <div className="case-featured-kpi flex flex-1 flex-col rounded-2xl p-3.5 sm:p-4">
        <span className="case-study-label font-mono text-[10px] uppercase tracking-[0.16em] text-accent-cyan/90">
          Outcomes
        </span>
        <div className="mt-3 grid flex-1 grid-cols-2 gap-2 sm:gap-2.5">
          {outcomes.map((metric) => (
            <div key={metric.label} className="case-featured-kpi__cell rounded-xl px-3 py-3 sm:px-3.5 sm:py-3.5">
              <span className="case-study-label font-mono text-[9px] uppercase tracking-[0.12em] text-muted/90">
                {metric.label}
              </span>
              <p className="case-featured-kpi__value mt-1.5 font-mono text-xl font-semibold leading-none tracking-tight text-accent-lime sm:text-[1.35rem] lg:text-2xl">
                <CountUp value={metric.value} />
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {outcomes.map((metric) => (
        <div
          key={metric.label}
          className="rounded-xl border border-border/70 bg-background/45 px-3 py-2.5"
        >
          <span className="case-study-label block font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
            {metric.label}
          </span>
          <span className="mt-1 block font-mono text-base font-semibold tabular-nums text-accent-lime">
            <CountUp value={metric.value} />
          </span>
        </div>
      ))}
    </div>
  );
}

function FeaturedCaseCard({ study }: { study: CaseStudy }) {
  const reduced = useReducedMotion();

  return (
    <GlowCard tilt tiltIntensity={1.5} glowColor="cyan" dataCursor="card" className="rounded-2xl">
      <motion.article
        className="glass-card relative overflow-hidden rounded-2xl border border-accent-cyan/12 p-5 md:p-6 lg:p-7"
        initial={reduced ? undefined : { opacity: 0, y: 28, filter: "blur(8px)" }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_18%_0%,rgba(0,194,255,0.06),transparent_55%),radial-gradient(ellipse_55%_50%_at_92%_88%,rgba(182,255,59,0.035),transparent_50%)]"
          aria-hidden
        />

        <div className="relative z-10 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] lg:items-stretch">
          <div className="flex min-w-0 flex-col">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="case-study-label font-mono text-[11px] uppercase tracking-[0.28em] text-accent-cyan">
                  Case {study.caseNumber}
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-semibold leading-snug md:text-[1.65rem] md:leading-tight">
                  {study.company}
                </h3>
                <p className="mt-1 text-sm leading-snug text-accent-cyan md:text-base">{study.title}</p>
              </div>
              <CaseStudyBrandBadge brandKey={study.brandKey} />
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <span className="case-study-label font-mono text-[10px] uppercase tracking-[0.14em] text-accent-cyan/90">
                  Problem
                </span>
                <p className="case-study-copy mt-1.5 text-sm leading-relaxed text-muted">{study.problem}</p>
              </div>
              <div>
                <span className="case-study-label font-mono text-[10px] uppercase tracking-[0.14em] text-accent-cyan/90">
                  Approach
                </span>
                <p className="case-study-copy mt-1.5 text-sm leading-relaxed text-muted">{study.approach}</p>
              </div>
            </div>

            <div className="mt-5 border-t border-border/70 pt-5 lg:mt-auto">
              <CaseStudyTags tags={study.tags} />
            </div>
          </div>

          <aside className="flex min-w-0 flex-col lg:border-l lg:border-border/50 lg:pl-6">
            <OutcomeGrid outcomes={study.outcomes} featured />
          </aside>
        </div>
      </motion.article>
    </GlowCard>
  );
}

function SupportingCaseCard({ study, index }: { study: CaseStudy; index: number }) {
  const reduced = useReducedMotion();

  return (
    <GlowCard tilt tiltIntensity={4} glowColor="cyan" dataCursor="card-subtle" className="h-full rounded-2xl">
      <motion.article
        className="glass-card flex h-full flex-col overflow-hidden rounded-2xl p-5 md:p-6"
        initial={reduced ? undefined : { opacity: 0, y: 24, filter: "blur(8px)" }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ delay: 0.12 + index * 0.1, duration: 0.65, ease: EASE_CINEMATIC }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="case-study-label font-mono text-[10px] uppercase tracking-[0.26em] text-accent-cyan">
              Case {study.caseNumber}
            </p>
            <h3 className="mt-1.5 font-heading text-lg font-semibold leading-snug">{study.company}</h3>
            <p className="mt-0.5 text-sm leading-snug text-accent-cyan">{study.title}</p>
          </div>
          <CaseStudyBrandBadge brandKey={study.brandKey} />
        </div>

        <p className="case-study-copy mt-4 flex-1 text-sm leading-relaxed text-muted">{study.summary}</p>

        <div className="mt-5">
          <OutcomeGrid outcomes={study.outcomes} />
        </div>

        <div className="mt-5 border-t border-border/70 pt-5">
          <CaseStudyTags tags={study.tags} />
        </div>
      </motion.article>
    </GlowCard>
  );
}

export function CaseStudies() {
  const featured = caseStudies.find((study) => study.featured) ?? caseStudies[0];
  const supporting = caseStudies.filter((study) => !study.featured);

  return (
    <section id="case-studies" className="section-padding relative bg-soft-bg">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">Case Studies</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Growth Problems I&apos;ve Solved
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            What was wrong, what I did and what changed. Client names are private.
          </p>
        </SectionReveal>

        <div className="mt-12 space-y-5 lg:space-y-6">
          <FeaturedCaseCard study={featured} />

          <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
            {supporting.map((study, i) => (
              <SupportingCaseCard key={study.id} study={study} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
