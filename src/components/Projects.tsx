"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/resumeData";
import { SectionReveal } from "./SectionReveal";
import { GlowCard } from "./motion/GlowCard";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { EASE_CINEMATIC } from "@/lib/motion";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const visualRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !isDesktop || !visualRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    visualRef.current.style.transform = `translate(${x * 14}px, ${y * 14}px)`;
  };

  const handleLeave = () => {
    if (visualRef.current) visualRef.current.style.transform = "";
  };

  return (
    <GlowCard
      tilt
      tiltIntensity={5}
      glowColor="cyan"
      cursorLabel="View"
      dataCursor="card"
      className="rounded-2xl"
    >
      <motion.article
        className="glass-card relative cursor-pointer overflow-hidden rounded-2xl p-6 md:p-7"
        initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ delay: index * 0.1, duration: 0.65, ease: EASE_CINEMATIC }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <div
          ref={visualRef}
          className="absolute -right-4 -top-4 h-32 w-32 opacity-20 transition-opacity duration-500 group-hover:opacity-40"
          style={{ willChange: "transform" }}
        >
          <svg viewBox="0 0 100 100" className="h-full w-full">
            <defs>
              <linearGradient id={`grad-${project.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00C2FF" />
                <stop offset="100%" stopColor="#B6FF3B" />
              </linearGradient>
            </defs>
            {[20, 35, 50, 65, 80].map((h, i) => (
              <rect
                key={i}
                x={i * 18 + 5}
                y={100 - h}
                width="12"
                height={h}
                rx="2"
                fill={`url(#grad-${project.id})`}
                opacity={0.3 + i * 0.12}
              />
            ))}
          </svg>
        </div>

        <p className="font-mono text-[10px] uppercase tracking-wider text-accent-cyan">
          {project.category}
        </p>
        <h3 className="mt-2 font-heading text-lg font-semibold">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <motion.span
              key={tag}
              className="rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-[10px] text-muted transition-colors group-hover:border-accent-cyan/30 group-hover:text-accent-cyan"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 + i * 0.04, ease: EASE_CINEMATIC }}
            >
              {tag}
            </motion.span>
          ))}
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
            Analytics, product operations, and machine learning projects that bridge strategy and
            technical execution.
          </p>
        </SectionReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
