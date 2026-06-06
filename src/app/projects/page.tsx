"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { projects } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";

export default function ProjectsPage() {
  const { t } = useTranslation();

  const grouped = projects.reduce<Record<string, typeof projects>>((acc, p) => {
    if (!acc[p.season]) acc[p.season] = [];
    acc[p.season].push(p);
    return acc;
  }, {});

  const seasons = Object.keys(grouped).sort((a, b) => Number(b) - Number(a));

  return (
    <main className="section-dark topo-bg-dark min-h-screen">
      <PageHeader label={t.projects.label} title={t.projects.title} highlight={t.projects.highlight} description={t.projects.desc} dark />

      <section className="mx-auto max-w-[1400px] px-6 pb-32 md:px-10">
        {seasons.map((season) => (
          <div key={season} className="mb-20">
            <h2 className="font-display mb-8 text-4xl text-accent">{season}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {grouped[season].map((project, i) => (
                <motion.div
                  key={project.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-border-dark"
                >
                  <Image src={project.image} alt={project.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" unoptimized />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5">
                    <p className="font-display text-lg tracking-wide text-white">{project.name}</p>
                    <p className="text-xs text-accent">{project.stack}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
