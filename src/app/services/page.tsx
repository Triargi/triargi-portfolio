"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { brand, links } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";

export default function ServicesPage() {
  const { t } = useTranslation();

  return (
    <main className="section-light topo-bg min-h-screen">
      <PageHeader label={t.services.label} title={t.services.title} highlight={t.services.highlight} description={t.services.desc} />

      <section className="mx-auto max-w-[1400px] px-6 pb-32 md:px-10">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.serviceItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="flex min-h-[220px] flex-col rounded-2xl border border-border bg-cream p-8 transition-all hover:border-accent"
            >
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
              <p className="font-display mt-4 text-2xl tracking-wide">{item.title}</p>
              <p className="mt-4 flex-1 text-muted">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-dark topo-bg-dark mt-20 rounded-2xl p-12 text-center"
        >
          <h2 className="font-display text-4xl tracking-wider text-white">{t.services.ctaTitle.toUpperCase()}</h2>
          <p className="mt-4 text-muted">{t.services.ctaDesc}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={links.email} className="btn-accent">{t.services.ctaButton}</a>
            <a href={brand.calendly} target="_blank" rel="noopener noreferrer" className="btn-accent-outline">{t.brand.ctaSecondary}</a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
