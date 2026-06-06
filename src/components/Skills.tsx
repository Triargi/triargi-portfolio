"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { skillCategories } from "@/data/resumeData";
import { SectionReveal } from "./SectionReveal";
import { EASE_CINEMATIC } from "@/lib/motion";

function FloatingSkillChip({
  skill,
  index,
}: {
  skill: string;
  index: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.span
      className="inline-block"
      initial={{ opacity: 0, scale: 0.92, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.025, duration: 0.4, ease: EASE_CINEMATIC }}
      whileTap={{ scale: 0.94 }}
    >
      <motion.span
        className="block rounded-lg border border-border bg-background/40 px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent-cyan/40 hover:text-accent-cyan"
        animate={reduced ? {} : { y: [0, -3, 0] }}
        transition={
          reduced
            ? undefined
            : {
                duration: 3.5 + (index % 5) * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: (index % 7) * 0.3,
              }
        }
      >
        {skill}
      </motion.span>
    </motion.span>
  );
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="section-padding relative bg-soft-bg">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">Skills</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Capability Matrix</h2>
          <p className="mt-4 max-w-2xl text-muted">
            Technical depth meets business fluency — from SQL and Python to GTM and stakeholder
            alignment.
          </p>
        </SectionReveal>

        <motion.div
          className="mt-8 flex flex-wrap gap-2"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
        >
          <motion.button
            type="button"
            onClick={() => setActiveCategory(null)}
            className={`rounded-full border px-4 py-2 font-mono text-xs transition-all ${
              activeCategory === null
                ? "border-accent-blue bg-accent-blue/10 text-accent-cyan"
                : "border-border text-muted hover:border-accent-blue/30"
            }`}
            whileTap={{ scale: 0.95 }}
          >
            All
          </motion.button>
          {skillCategories.map((cat) => (
            <motion.button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
              className={`rounded-full border px-4 py-2 font-mono text-xs transition-all ${
                activeCategory === cat.id
                  ? "border-accent-blue bg-accent-blue/10 text-accent-cyan"
                  : "border-border text-muted hover:border-accent-blue/30"
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {cat.title}
            </motion.button>
          ))}
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {skillCategories.map((cat, catIndex) => {
            const isVisible = !activeCategory || activeCategory === cat.id;
            return (
              <AnimatePresence key={cat.id} mode="popLayout">
                {isVisible && (
                  <motion.div
                    className="glass-card rounded-2xl p-6"
                    initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                    transition={{ delay: catIndex * 0.06, duration: 0.5, ease: EASE_CINEMATIC }}
                  >
                    <h3 className="font-heading text-base font-semibold">{cat.title}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {cat.skills.map((skill, i) => (
                        <FloatingSkillChip key={skill} skill={skill} index={i + catIndex * 10} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            );
          })}
        </div>
      </div>
    </section>
  );
}
