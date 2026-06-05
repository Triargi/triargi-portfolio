"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { onStackItems, stats, recentResults } from "@/data/content";

export default function OnStackPage() {
  return (
    <main>
      <PageHeader
        label="Professional"
        title="On"
        highlight="Stack"
        description="Most recent results, career stats, and work from the build side — AI, front end, UI/UX, and digital marketing."
      />

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-surface/50 p-6 text-center"
            >
              <p className="font-display text-4xl font-bold text-accent">{stat.value}</p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="font-display mb-8 text-2xl font-bold">Recent Results</h2>
        <div className="divide-y divide-border rounded-2xl border border-border">
          {recentResults.map((r, i) => (
            <motion.div
              key={r.project}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between px-6 py-5"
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

      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="grid gap-8 md:grid-cols-2">
          {onStackItems.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-border"
            >
              <div className="relative h-56">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-muted">{item.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}
