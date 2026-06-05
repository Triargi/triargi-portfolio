"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { brand, links } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";

export default function StoryPage() {
  const { t } = useTranslation();

  return (
    <main>
      <PageHeader label={t.story.label} title={t.story.title} highlight={t.story.highlight} description={t.story.desc} />

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="space-y-0">
          {t.journey.map((step, i) => (
            <motion.div
              key={step.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`flex flex-col gap-8 border-b border-border py-12 md:flex-row md:items-center ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1">
                <p className="font-display text-3xl font-bold text-accent">{step.year}</p>
                <h2 className="font-display mt-2 text-2xl font-bold">{step.title}</h2>
                <p className="mt-4 text-lg text-muted">{step.desc}</p>
              </div>
              <div className="relative h-48 w-full flex-1 overflow-hidden rounded-2xl bg-surface md:h-64">
                <div className="flex h-full items-center justify-center font-display text-6xl font-bold text-accent/10">
                  {step.year}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold">{t.story.personalTitle}</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{t.story.personalDesc}</p>
            <blockquote className="mt-8 border-l-2 border-accent pl-6 italic text-muted">
              &ldquo;{t.brand.quote}&rdquo;
            </blockquote>
          </div>
          <div className="relative h-96 overflow-hidden rounded-2xl border border-accent/20 lg:h-[480px]">
            <Image
              src={brand.profileImage}
              alt="Muhammad Triargi"
              fill
              className="object-cover object-top"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-border bg-surface/30 p-8 text-center">
          <p className="font-display text-2xl font-bold">@mtriargi on Threads</p>
          <p className="mt-2 text-muted">Argi | Ngerti Digital Bareng</p>
          <a
            href={links.threads}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full border border-accent px-6 py-2 text-sm uppercase tracking-widest text-accent transition-all hover:bg-accent hover:text-background"
          >
            Follow →
          </a>
        </div>
      </section>
    </main>
  );
}
