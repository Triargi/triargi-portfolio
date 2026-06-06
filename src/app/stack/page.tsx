"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { useTranslation } from "@/contexts/LanguageContext";

export default function StackPage() {
  const { t } = useTranslation();

  return (
    <main className="section-light topo-bg min-h-screen">
      <PageHeader label={t.stack.label} title={t.stack.title} highlight={t.stack.highlight} description={t.stack.desc} />

      <section className="mx-auto max-w-[1400px] px-6 pb-32 md:px-10">
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-2xl tracking-wider text-accent">{t.stack.building.toUpperCase()}</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {t.stackBuilding.map((tool) => (
                <span key={tool} className="rounded-full bg-accent px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0a0a0a]">
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h2 className="font-display text-2xl tracking-wider">{t.stack.foundation.toUpperCase()}</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {t.stackFoundation.map((tool) => (
                <span key={tool} className="rounded-full border border-border bg-cream px-4 py-2 text-xs uppercase tracking-wider text-muted">
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-dark topo-bg-dark mt-16 rounded-2xl p-8"
        >
          <p className="font-display text-2xl tracking-wider text-white">LEARNING ROADMAP 2026</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { phase: "Now", items: "Next.js, React, TypeScript, Tailwind, GSAP" },
              { phase: "Q3 2026", items: "UI/UX Design, Figma, Design Systems" },
              { phase: "Q4 2026", items: "Backend, APIs, Databases" },
            ].map((row) => (
              <div key={row.phase} className="rounded-xl border border-border-dark p-5">
                <p className="text-xs uppercase tracking-widest text-accent">{row.phase}</p>
                <p className="mt-2 text-sm text-muted">{row.items}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
