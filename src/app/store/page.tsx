"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { storeItems } from "@/data/content";

export default function StorePage() {
  return (
    <main>
      <PageHeader
        label="Triargi Store"
        title="Resources for"
        highlight="Builders"
        description="Templates, component libraries, and playbooks — designed for developers and marketers who ship fast."
      />

      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="grid gap-8 md:grid-cols-3">
          {storeItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col rounded-2xl border border-border bg-surface/30 p-8 transition-all hover:border-accent/40"
            >
              <div className="mb-6 flex h-40 items-center justify-center rounded-xl bg-gradient-to-br from-accent/10 to-accent-secondary/10">
                <span className="font-display text-5xl font-bold text-accent/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold group-hover:text-accent">{item.title}</h3>
              <p className="mt-3 flex-1 text-muted">{item.desc}</p>
              <div className="mt-6 flex items-center justify-between">
                <p className="font-display text-2xl font-bold text-accent">{item.price}</p>
                <button className="rounded-full border border-accent px-5 py-2 text-xs uppercase tracking-wider text-accent transition-all hover:bg-accent hover:text-background">
                  Get it
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
