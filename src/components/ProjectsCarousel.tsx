"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects } from "@/data/content";

export function ProjectsCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section ref={ref} className="overflow-hidden py-32">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-display text-xs uppercase tracking-[0.4em] text-muted">Projects</p>
        <h2 className="font-display mt-4 text-5xl font-bold md:text-7xl">
          Hall of <span className="text-accent">Fame</span>
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          From AI dashboards to brand campaigns — a collection of builds that pushed my craft forward.
        </p>
      </div>

      <motion.div style={{ x }} className="mt-16 flex gap-6 px-6">
        {projects.map((project) => (
          <div
            key={project.name}
            className="group relative h-80 w-64 flex-shrink-0 overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover opacity-70 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <p className="font-mono text-xs text-accent">{project.season}</p>
              <p className="font-display mt-1 text-lg font-bold">{project.name}</p>
            </div>
          </div>
        ))}
      </motion.div>

      <div className="mx-auto mt-12 max-w-7xl px-6">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-accent transition-colors hover:text-foreground"
        >
          View all projects →
        </Link>
      </div>
    </section>
  );
}
