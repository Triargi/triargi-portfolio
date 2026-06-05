"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { workAreas, recentResults, awards } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";

export default function WorkPage() {
  const { t } = useTranslation();

  return (
    <main>
      <PageHeader label={t.work.label} title={t.work.title} highlight={t.work.highlight} description={t.work.desc} />

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {t.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-surface/50 p-6 text-center"
            >
              <p className="font-display text-3xl font-bold text-accent md:text-4xl">{stat.value}</p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="font-display mb-8 text-2xl font-bold">{t.work.recentTitle}</h2>
        <div className="divide-y divide-border rounded-2xl border border-border">
          {recentResults.map((r, i) => (
            <motion.div
              key={r.project}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-col justify-between gap-2 px-6 py-5 md:flex-row md:items-center"
            >
              <div>
                <p className="font-medium">{r.project}</p>
                <p className="text-sm text-muted">{r.date}</p>
              </div>
              <p className="font-display text-accent">{r.result}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="font-display mb-8 text-2xl font-bold">{t.work.areasTitle}</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {workAreas.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-border"
            >
              <div className="relative h-56">
                <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" unoptimized />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-muted">{item.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-32">
        <h2 className="font-display mb-8 text-2xl font-bold">Awards</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {awards.map((award) => (
            <div key={award.title} className="rounded-2xl border border-accent/20 bg-accent/5 p-6">
              <p className="font-display font-bold">{award.title}</p>
              <p className="mt-1 text-sm text-muted">{award.org} · {award.year}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
