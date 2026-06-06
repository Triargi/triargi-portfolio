"use client";

import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";

export function ProjectsCarousel() {
  const { t } = useTranslation();

  return (
    <section className="section-dark topo-bg-dark py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <h2 className="font-display text-6xl tracking-wider text-white md:text-8xl">
              {t.projects.title.toUpperCase()}
            </h2>
            <p className="font-serif-display mt-2 text-5xl italic text-accent md:text-6xl">
              {t.projects.highlight}
            </p>
          </div>
          <p className="text-muted lg:text-right">{t.projects.desc}</p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-border-dark bg-dark-surface"
            >
              <Image src={project.image} alt={project.name} fill className="object-cover opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100" unoptimized />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="font-mono text-[10px] text-accent">{project.season}</p>
                <p className="font-display mt-1 text-sm tracking-wide text-white">{project.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link href="/projects" className="font-display text-sm tracking-[0.3em] text-accent transition-colors hover:text-white">
            {t.home.viewProjects.toUpperCase()} →
          </Link>
        </div>
      </div>
    </section>
  );
}
