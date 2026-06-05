"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { partners, brand } from "@/data/content";

export default function PartnershipsPage() {
  return (
    <main>
      <PageHeader
        label="Collaborations"
        title="Partners"
        highlight="& Campaigns"
        description="Proud to collaborate with teams who share a passion for performance across a range of industries."
      />

      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {partners.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group flex min-h-[200px] flex-col justify-between rounded-2xl border border-border bg-surface/30 p-8 transition-all hover:border-accent/50 hover:bg-surface/60"
            >
              <div>
                <p className="font-display text-3xl font-bold transition-colors group-hover:text-accent">
                  {p.name}
                </p>
                <p className="mt-4 text-muted">{p.desc}</p>
              </div>
              <p className="mt-6 text-xs uppercase tracking-[0.3em] text-muted">Partner</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 rounded-2xl border border-accent/20 bg-accent/5 p-12 text-center"
        >
          <h2 className="font-display text-3xl font-bold">Interested in collaborating?</h2>
          <p className="mt-4 text-muted">Let&apos;s build something remarkable together.</p>
          <a
            href={`mailto:${brand.businessEmail}`}
            className="mt-8 inline-block rounded-full bg-accent px-8 py-3 text-sm font-medium uppercase tracking-[0.2em] text-background"
          >
            Get in touch
          </a>
        </motion.div>
      </section>
    </main>
  );
}
