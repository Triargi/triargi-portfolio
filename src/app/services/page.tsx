"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { brand, links } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";

export default function ServicesPage() {
  const { t } = useTranslation();

  return (
    <main>
      <PageHeader label={t.services.label} title={t.services.title} highlight={t.services.highlight} description={t.services.desc} />

      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.serviceItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group flex min-h-[220px] flex-col rounded-2xl border border-border bg-surface/30 p-8 transition-all hover:border-accent/50"
            >
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
              <p className="font-display mt-4 text-2xl font-bold transition-colors group-hover:text-accent">{item.title}</p>
              <p className="mt-4 flex-1 text-muted">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 rounded-2xl border border-accent/20 bg-accent/5 p-12 text-center"
        >
          <h2 className="font-display text-3xl font-bold">{t.services.ctaTitle}</h2>
          <p className="mt-4 text-muted">{t.services.ctaDesc}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={links.email} className="rounded-full bg-accent px-8 py-3 text-sm font-medium uppercase tracking-[0.15em] text-background">
              {t.services.ctaButton}
            </a>
            <a
              href={brand.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-accent px-8 py-3 text-sm uppercase tracking-[0.15em] text-accent transition-all hover:bg-accent hover:text-background"
            >
              {t.brand.ctaSecondary}
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
