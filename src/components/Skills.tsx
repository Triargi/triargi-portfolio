"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillCategories } from "@/data/resumeData";
import { SectionReveal } from "./SectionReveal";
import { EASE_CINEMATIC } from "@/lib/motion";

type SkillCategory = (typeof skillCategories)[number];

function FloatingSkillChip({ skill, index }: { skill: string; index: number }) {
  return (
    <motion.span
      className="inline-block"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 10) * 0.025, duration: 0.3, ease: EASE_CINEMATIC }}
    >
      <span
        className="skill-chip block rounded-lg border border-border bg-background/40 px-3 py-1.5 text-muted hover:border-accent-cyan/40 hover:text-accent-cyan"
      >
        {skill}
      </span>
    </motion.span>
  );
}

function SkillCategoryCard({
  category,
  index,
  featured = false,
  wide = false,
}: {
  category: SkillCategory;
  index: number;
  featured?: boolean;
  wide?: boolean;
}) {
  return (
    <motion.article
      className={`glass-card rounded-2xl ${
        featured ? "border border-accent-cyan/12 p-6 md:p-7" : "p-6"
      } ${wide ? "sm:col-span-2" : ""} ${category.id === "applied-ai" ? "skill-card--ai" : ""}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ delay: index * 0.04, duration: 0.3, ease: EASE_CINEMATIC }}
    >
      <h3 className="skill-safe-text font-heading text-base font-semibold md:text-lg">
        {category.title}
      </h3>
      <p className="skill-safe-text mt-1.5 max-w-3xl text-sm leading-snug text-muted">
        {category.description}
      </p>
      <p className="skill-safe-text mt-2 max-w-3xl text-[11px] leading-snug tracking-[0.01em] text-muted/80">
        <span className="text-muted/80">Applied to · </span>
        <span className="text-muted/80">
          {category.appliedTo.map((item, i) => (
            <span key={item}>
              {i > 0 && <span className="text-accent-cyan/35"> · </span>}
              {item}
            </span>
          ))}
        </span>
      </p>
      <div className={`flex flex-wrap gap-2 ${featured ? "mt-4" : "mt-3.5"}`}>
        {category.skills.map((skill, i) => (
          <FloatingSkillChip key={skill} skill={skill} index={i + index * 10} />
        ))}
      </div>
    </motion.article>
  );
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const filteredCategory = activeCategory
    ? skillCategories.find((cat) => cat.id === activeCategory)
    : null;

  return (
    <section id="skills" className="section-padding relative bg-soft-bg">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">Skills</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">What I Work With</h2>
          <p className="mt-4 max-w-2xl text-muted">
            Pick a group to see the skills and tools behind it.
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
            aria-pressed={activeCategory === null}
            className={`skill-tab rounded-full border min-h-11 px-4 py-2 transition ${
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
              aria-pressed={activeCategory === cat.id}
              className={`skill-tab rounded-full border min-h-11 px-4 py-2 transition ${
                activeCategory === cat.id
                  ? "border-accent-blue bg-accent-blue/10 text-accent-cyan"
                  : "border-border text-muted hover:border-accent-blue/30"
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {cat.tabLabel ?? cat.title}
            </motion.button>
          ))}
        </motion.div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {filteredCategory ? (
              <motion.div
                key={`featured-${filteredCategory.id}`}
                className="grid grid-cols-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE_CINEMATIC }}
              >
                <SkillCategoryCard category={filteredCategory} index={0} featured />
              </motion.div>
            ) : (
              <motion.div
                key="all-categories"
                className="grid gap-6 sm:grid-cols-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE_CINEMATIC }}
              >
                {skillCategories.map((cat, catIndex) => (
                  <SkillCategoryCard
                    key={cat.id}
                    category={cat}
                    index={catIndex}
                    wide={cat.id === "applied-ai"}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
