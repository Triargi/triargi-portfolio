"use client";

import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/resumeData";
import { SectionReveal } from "./SectionReveal";
import { ProjectCardVisual } from "./ProjectCardVisual";
import { GlowCard } from "./motion/GlowCard";
import { EASE_CINEMATIC } from "@/lib/motion";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const reduced = useReducedMotion();

  return (
    <GlowCard
      tilt
      tiltIntensity={4}
      glowColor="cyan"
      dataCursor="card-subtle"
      className="h-full rounded-2xl"
    >
      <motion.article
        className="project-card glass-card flex h-full flex-col overflow-hidden rounded-2xl"
        initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ delay: index * 0.1, duration: 0.65, ease: EASE_CINEMATIC }}
      >
        <div className="project-card__header">
          <div className="project-card__meta min-w-0 flex-1">
            <p className="project-card__eyebrow font-mono text-[10px] uppercase tracking-[0.18em] text-accent-cyan">
              {project.category}
            </p>
            {"period" in project && project.period ? (
              <p className="project-card__period mt-1.5 font-mono text-[10px] tracking-[0.08em] text-muted/70">
                {project.period}
              </p>
            ) : null}
          </div>

          <div className="project-card__visual shrink-0" aria-hidden>
            <ProjectCardVisual projectId={project.id} />
          </div>
        </div>

        <div className="project-card__body flex flex-1 flex-col px-6 pb-6 pt-5 md:px-7 md:pb-7">
          <h3 className="font-heading text-lg font-semibold leading-snug text-foreground">
            {project.title}
          </h3>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
            {project.description}
          </p>

          <p className="project-card__deliverable mt-4 font-mono text-[10px] leading-relaxed tracking-[0.04em] text-accent-cyan/70">
            <span className="text-muted/45">Output · </span>
            {project.deliverable}
          </p>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-border/70 pt-5">
            {project.tags.map((tag, i) => (
              <motion.span
                key={tag}
                className="project-card__tag rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-[10px] text-muted transition-colors group-hover:border-accent-cyan/30 group-hover:text-accent-cyan"
                initial={reduced ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + i * 0.04, ease: EASE_CINEMATIC }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.article>
    </GlowCard>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">Projects</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Selected Work</h2>
          <p className="mt-4 max-w-2xl text-muted">
            Analytics, product operations, and machine learning projects from campaign performance
            work and structured learning programs.
          </p>
        </SectionReveal>

        <div className="mt-12 grid items-stretch gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
