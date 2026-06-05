"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { projects } from "@/data/content";

export default function ProjectsPage() {
  const grouped = projects.reduce<Record<string, typeof projects>>((acc, p) => {
    if (!acc[p.season]) acc[p.season] = [];
    acc[p.season].push(p);
    return acc;
  }, {});

  const seasons = Object.keys(grouped).sort((a, b) => Number(b) - Number(a));

  return (
    <main>
      <PageHeader
        label="Portfolio"
        title="Projects"
        highlight="Hall of Fame"
        description="From AI dashboards to brand campaigns — innovative builds that define my craft across seasons."
      />

      <section className="mx-auto max-w-7xl px-6 pb-32">
        {seasons.map((season) => (
          <div key={season} className="mb-20">
            <h2 className="font-display mb-8 text-3xl font-bold text-accent">{season}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {grouped[season].map((project, i) => (
                <motion.div
                  key={project.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border"
                >
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-6 left-6">
                    <p className="font-display text-xl font-bold">{project.name}</p>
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
