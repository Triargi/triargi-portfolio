"use client";

import { techStack } from "@/data/content";
import { Reveal } from "@/components/argi/Reveal";
import { TextReveal } from "@/components/argi/TextReveal";
import { motion } from "framer-motion";

export function TechStackSection() {
  const doubled = [...techStack, ...techStack];

  return (
    <section className="section-padding relative overflow-hidden border-y border-border">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Tech Stack</p>
        </Reveal>
        <TextReveal text="Tools I Build With" className="font-display mt-4 text-4xl uppercase md:text-6xl" />
      </div>

      <div className="mt-16 overflow-hidden">
        <div className="animate-marquee flex w-max gap-6">
          {doubled.map((tech, i) => (
            <motion.div
              key={`${tech.name}-${i}`}
              className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border border-border bg-surface/50 transition-colors hover:border-accent/50"
              whileHover={{ y: -6, boxShadow: "0 0 30px rgba(204,255,0,0.15)" }}
            >
              <span className="font-display text-lg" style={{ color: tech.color }}>
                {tech.name.slice(0, 2)}
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-wider text-muted">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
