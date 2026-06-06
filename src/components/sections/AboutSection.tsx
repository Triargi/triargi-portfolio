"use client";

import { about, experience, stats } from "@/data/content";
import { Reveal } from "@/components/argi/Reveal";
import { TextReveal } from "@/components/argi/TextReveal";
import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="about" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-accent">About</p>
        </Reveal>

        <TextReveal
          text={about.headline}
          className="font-display mt-4 max-w-3xl text-4xl uppercase leading-tight md:text-6xl"
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-muted">{about.bio}</p>
            <ul className="mt-8 space-y-3">
              {about.skills.map((skill, i) => (
                <motion.li
                  key={skill}
                  className="flex items-center gap-3 text-sm"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {skill}
                </motion.li>
              ))}
            </ul>

            <div className="mt-12 grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <motion.div
                  key={s.label}
                  className="rounded-2xl border border-border p-5 transition-colors hover:border-accent/40"
                  whileHover={{ y: -4 }}
                >
                  <p className="font-display text-3xl text-accent md:text-4xl">{s.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-muted">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="glass-card rounded-3xl p-8">
              <p className="mb-8 text-xs uppercase tracking-[0.3em] text-muted">Experience</p>
              <div className="space-y-8">
                {experience.map((item, i) => (
                  <motion.div
                    key={item.company}
                    className="group relative border-l-2 border-border pl-6 transition-colors hover:border-accent"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <p className="text-xs text-muted">{item.period}</p>
                    <p className="mt-1 font-medium group-hover:text-accent transition-colors">{item.role}</p>
                    <p className="text-sm text-muted">{item.company}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
