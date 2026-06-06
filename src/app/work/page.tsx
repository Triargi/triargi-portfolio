"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { workAreas, recentResults, awards } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";

export default function WorkPage() {
  const { t } = useTranslation();

  return (
    <main className="section-light topo-bg min-h-screen">
      <PageHeader label={t.work.label} title={t.work.title} highlight={t.work.highlight} description={t.work.desc} />

      <section className="mx-auto max-w-[1400px] px-6 pb-20 md:px-10">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {t.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-cream p-6 text-center"
            >
              <p className="font-display text-4xl text-accent">{stat.value}</p>
              <p className="mt-2 text-xs uppercase tracking-wider text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-dark topo-bg-dark py-20">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <h2 className="font-display text-3xl tracking-wider text-white">{t.work.recentTitle.toUpperCase()}</h2>
          <div className="mt-8 divide-y divide-border-dark rounded-2xl border border-border-dark">
            {recentResults.map((r, i) => (
              <motion.div
                key={r.project}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex flex-col justify-between gap-2 px-6 py-5 md:flex-row md:items-center"
              >
                <div>
                  <p className="font-medium text-white">{r.project}</p>
                  <p className="text-sm text-muted">{r.date}</p>
                </div>
                <p className="font-display text-accent">{r.result}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-20 md:px-10">
        <h2 className="font-display text-3xl tracking-wider">{t.work.areasTitle.toUpperCase()}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {workAreas.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-2xl border border-border"
            >
              <div className="relative h-52">
                <Image src={item.image} alt={item.title} fill className="object-cover" unoptimized />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl tracking-wide text-accent">{item.title}</h3>
                <p className="mt-2 text-muted">{item.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-32 md:px-10">
        <h2 className="font-display text-3xl tracking-wider">AWARDS</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {awards.map((award) => (
            <div key={award.title} className="rounded-2xl border border-accent/30 bg-accent/5 p-6">
              <p className="font-display text-lg tracking-wide">{award.title}</p>
              <p className="mt-1 text-sm text-muted">{award.org} · {award.year}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
