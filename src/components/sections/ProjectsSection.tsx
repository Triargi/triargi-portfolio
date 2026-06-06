"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { projects } from "@/data/content";
import { Reveal } from "@/components/argi/Reveal";
import { TextReveal } from "@/components/argi/TextReveal";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Selected Work</p>
        </Reveal>
        <TextReveal text="Projects That Ship" className="font-display mt-4 text-4xl uppercase md:text-6xl" />

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.1}>
              <motion.a
                href={project.href}
                data-magnetic
                className="group relative block overflow-hidden rounded-2xl border border-border bg-surface/50"
                whileHover="hover"
                initial="rest"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <motion.div
                    className="absolute inset-0"
                    variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />

                  <motion.div
                    className="absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-background"
                    variants={{ rest: { scale: 1, rotate: 0 }, hover: { scale: 1.1, rotate: 45 } }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  >
                    ↗
                  </motion.div>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-2xl uppercase transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{project.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border px-3 py-1 text-[10px] uppercase tracking-wider text-muted transition-colors group-hover:border-accent/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-accent opacity-0"
                  variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
