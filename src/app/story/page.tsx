"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { brand, links } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";

export default function StoryPage() {
  const { t } = useTranslation();

  return (
    <main className="section-light topo-bg min-h-screen">
      <PageHeader label={t.story.label} title={t.story.title} highlight={t.story.highlight} description={t.story.desc} />

      <section className="section-dark topo-bg-dark py-20">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          {t.journey.map((step, i) => (
            <motion.div
              key={step.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid gap-6 border-b border-border-dark py-10 md:grid-cols-[100px_1fr]"
            >
              <p className="font-display text-3xl text-accent">{step.year}</p>
              <div>
                <h2 className="font-display text-2xl tracking-wide text-white">{step.title}</h2>
                <p className="mt-3 text-muted">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-20 md:px-10">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl tracking-wider">{t.story.personalTitle.toUpperCase()}</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{t.story.personalDesc}</p>
            <blockquote className="mt-8 border-l-2 border-accent pl-6 font-serif-display text-xl italic text-muted">
              &ldquo;{t.brand.quote}&rdquo;
            </blockquote>
          </div>
          <div className="relative h-96 overflow-hidden rounded-2xl border border-border lg:h-[480px]">
            <Image src={brand.profileImage} alt="Muhammad Triargi" fill className="object-cover object-top" priority />
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-border bg-cream p-10 text-center">
          <p className="font-display text-3xl tracking-wider">@mtriargi</p>
          <p className="mt-2 text-muted">Argi | Ngerti Digital Bareng</p>
          <a href={links.threads} target="_blank" rel="noopener noreferrer" className="btn-accent mt-6">
            Follow on Threads
          </a>
        </div>
      </section>
    </main>
  );
}
