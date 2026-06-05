"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/Hero";
import { HorizontalScroll } from "@/components/HorizontalScroll";
import { ParallaxReveal } from "@/components/ParallaxReveal";
import { SplitSection } from "@/components/SplitSection";
import { ProjectsCarousel } from "@/components/ProjectsCarousel";
import { brand, timelinePhotos, links } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const { t, locale } = useTranslation();

  return (
    <>
      <Preloader onComplete={() => setLoaded(true)} />

      {loaded && (
        <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <Hero />

          {/* Stats */}
          <section className="border-y border-border py-16">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
              {t.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <p className="font-display text-4xl font-bold text-accent md:text-5xl">{stat.value}</p>
                  <p className="mt-2 text-sm text-muted">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </section>

          <HorizontalScroll />

          {/* Message */}
          <section className="relative py-32">
            <div className="mx-auto max-w-7xl px-6">
              <p className="font-mono text-xs uppercase tracking-[0.4em] text-accent">{t.home.messageLabel}</p>
              <div className="mt-12 grid gap-12 lg:grid-cols-2">
                <p className="font-display text-3xl font-medium leading-snug md:text-4xl">{t.home.messageHeadline}</p>
                <div>
                  <p className="text-lg leading-relaxed text-muted">{t.brand.message}</p>
                  <blockquote className="mt-8 border-l-2 border-accent pl-6 italic text-muted">
                    &ldquo;{t.brand.quote}&rdquo;
                  </blockquote>
                  <p className="font-display mt-8 text-5xl font-bold text-accent/60">{brand.signature}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Journey */}
          <section className="bg-surface/20 py-32">
            <div className="mx-auto max-w-7xl px-6">
              <h2 className="font-display text-5xl font-bold md:text-6xl">
                {t.home.journeyTitle}{" "}
                <span className="text-accent">{t.home.journeyHighlight}</span>
              </h2>
              <div className="mt-16 space-y-0">
                {t.journey.map((step, i) => (
                  <motion.div
                    key={step.year}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="grid gap-4 border-b border-border py-8 md:grid-cols-[120px_1fr]"
                  >
                    <p className="font-display text-2xl font-bold text-accent">{step.year}</p>
                    <div>
                      <p className="font-display text-xl font-bold">{step.title}</p>
                      <p className="mt-2 text-muted">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Timeline photos */}
          <section className="py-20">
            <div className="mx-auto max-w-7xl px-6">
              <p className="mx-auto mb-16 max-w-2xl text-center text-lg text-muted">{t.brand.bio}</p>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {timelinePhotos.map((photo, i) => (
                  <ParallaxReveal key={photo.location} image={photo.image} location={photo.location} size={photo.size} index={i} />
                ))}
              </div>
            </div>
          </section>

          {/* Why work with me */}
          <section className="py-32">
            <div className="mx-auto max-w-7xl px-6">
              <h2 className="font-display text-5xl font-bold md:text-6xl">
                {t.home.whyTitle}{" "}
                <span className="text-accent">{t.home.whyHighlight}</span>
              </h2>
              <div className="mt-16 grid gap-6 sm:grid-cols-2">
                {t.home.whyItems.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-2xl border border-border bg-surface/30 p-8 transition-all hover:border-accent/40"
                  >
                    <p className="font-display text-xl font-bold text-accent">{item.title}</p>
                    <p className="mt-3 text-muted">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Companies */}
          <section className="border-y border-border py-16">
            <div className="mx-auto max-w-7xl px-6 text-center">
              <p className="text-xs uppercase tracking-[0.4em] text-muted">
                {t.home.experienceTitle} {t.home.experienceHighlight}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-8 md:gap-16">
                {t.companies.map((company) => (
                  <span key={company} className="font-display text-lg font-bold text-foreground/60 transition-colors hover:text-accent md:text-xl">
                    {company}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <SplitSection
            titleTop={t.split.onStack.top}
            titleBottom={t.split.onStack.bottom}
            description={t.split.onStack.desc}
            href="/work"
            linkText={t.split.onStack.link}
            image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"
          />
          <SplitSection
            titleTop={t.split.beyond.top}
            titleBottom={t.split.beyond.bottom}
            description={t.split.beyond.desc}
            href="/story"
            linkText={t.split.beyond.link}
            image="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80"
            reversed
          />

          <ProjectsCarousel />

          {/* Threads */}
          <section className="py-32">
            <div className="mx-auto max-w-7xl px-6">
              <h2 className="font-display text-5xl font-bold">
                {t.home.threadsTitle}{" "}
                <span className="text-accent">{t.home.threadsHighlight}</span>
              </h2>
              <p className="mt-4 max-w-xl text-muted">{t.home.threadsDesc}</p>
              <div className="mt-12 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-border bg-surface/30 p-8">
                  <p className="font-display text-2xl font-bold">@mtriargi</p>
                  <p className="mt-2 text-sm text-muted">Argi | Ngerti Digital Bareng</p>
                  <p className="mt-4 text-muted">
                    {locale === "id"
                      ? "Lagi ngulik AI & dunia digital. Bukan karena gue paling ngerti — gue juga masih belajar."
                      : "Exploring AI & the digital world. Not because I know the most — I'm still learning too."}
                  </p>
                  <a
                    href={links.threads}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block text-sm uppercase tracking-[0.3em] text-accent hover:text-foreground"
                  >
                    Follow on Threads →
                  </a>
                </div>
                <div className="rounded-2xl border border-border bg-surface/30 p-8">
                  <p className="text-xs uppercase tracking-[0.3em] text-accent">Latest Topics</p>
                  <ul className="mt-6 space-y-4">
                    <li className="border-b border-border pb-4">
                      <p className="font-medium">AI Agent vs ChatGPT</p>
                      <p className="mt-1 text-sm text-muted">What&apos;s the real difference?</p>
                    </li>
                    <li className="border-b border-border pb-4">
                      <p className="font-medium">Ngerti Digital Bareng</p>
                      <p className="mt-1 text-sm text-muted">Why I started sharing what I learn</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Contact CTA */}
          <section className="relative overflow-hidden py-32">
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=80"
                alt="Contact"
                fill
                className="object-cover opacity-20"
                unoptimized
              />
            </div>
            <div className="relative mx-auto max-w-7xl px-6 text-center">
              <h2 className="font-display text-5xl font-bold md:text-7xl">
                {t.home.contactTitle}{" "}
                <span className="text-gradient">{t.home.contactHighlight}</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-muted">{t.home.contactDesc}</p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <a
                  href={links.email}
                  className="rounded-full bg-accent px-8 py-3 text-sm font-medium uppercase tracking-[0.15em] text-background transition-transform hover:scale-105"
                >
                  {t.brand.ctaPrimary}
                </a>
                <a
                  href={brand.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-accent px-8 py-3 text-sm uppercase tracking-[0.15em] text-accent transition-all hover:bg-accent hover:text-background"
                >
                  {t.brand.ctaSecondary}
                </a>
                <Link
                  href="/services"
                  className="rounded-full border border-border px-8 py-3 text-sm uppercase tracking-[0.15em] text-muted transition-all hover:text-foreground"
                >
                  {t.home.exploreServices} →
                </Link>
              </div>
            </div>
          </section>
        </motion.main>
      )}
    </>
  );
}
