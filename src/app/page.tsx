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
import { SocialFan } from "@/components/SocialFan";
import { brand, timelinePhotos, links } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const { t } = useTranslation();

  return (
    <>
      <Preloader onComplete={() => setLoaded(true)} />

      {loaded && (
        <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <Hero />

          {/* Stats — cream section */}
          <section className="section-light topo-bg border-y border-border py-20">
            <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-10 px-6 md:grid-cols-4 md:px-10">
              {t.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <p className="font-display text-5xl text-accent md:text-6xl">{stat.value}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </section>

          <HorizontalScroll />

          {/* Message — cream editorial */}
          <section className="section-light topo-bg py-32">
            <div className="mx-auto max-w-[1400px] px-6 md:px-10">
              <p className="font-serif-display text-4xl italic text-accent md:text-5xl">Triargi</p>
              <p className="mt-2 text-xs uppercase tracking-[0.4em] text-muted">{t.home.messageLabel}</p>

              <div className="mt-12 grid gap-12 lg:grid-cols-2">
                <p className="font-display text-3xl leading-tight tracking-wide text-[#0a0a0a] md:text-4xl">
                  {t.home.messageHeadline}
                </p>
                <div>
                  <p className="text-lg leading-relaxed text-muted">{t.brand.message}</p>
                  <blockquote className="mt-8 border-l-2 border-accent pl-6 font-serif-display text-xl italic text-muted">
                    &ldquo;{t.brand.quote}&rdquo;
                  </blockquote>
                </div>
              </div>
            </div>
          </section>

          {/* Journey — dark */}
          <section className="section-dark topo-bg-dark py-32">
            <div className="mx-auto max-w-[1400px] px-6 md:px-10">
              <h2 className="font-display text-6xl tracking-wider text-white md:text-8xl">
                {t.home.journeyTitle.toUpperCase()}
              </h2>
              <p className="font-serif-display -mt-2 text-5xl italic text-accent md:text-6xl">{t.home.journeyHighlight}</p>

              <div className="mt-16 space-y-0">
                {t.journey.map((step, i) => (
                  <motion.div
                    key={step.year}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="grid gap-4 border-b border-border-dark py-8 md:grid-cols-[100px_1fr]"
                  >
                    <p className="font-display text-3xl text-accent">{step.year}</p>
                    <div>
                      <p className="font-display text-xl tracking-wide text-white">{step.title}</p>
                      <p className="mt-2 text-muted">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Photo grid — cream */}
          <section className="section-light topo-bg py-20">
            <div className="mx-auto max-w-[1400px] px-6 md:px-10">
              <p className="mx-auto mb-12 max-w-2xl text-center text-muted">{t.brand.bio}</p>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
                {timelinePhotos.map((photo, i) => (
                  <ParallaxReveal key={photo.location} image={photo.image} location={photo.location} size={photo.size} index={i} light />
                ))}
              </div>
            </div>
          </section>

          {/* Why hire me */}
          <section className="section-light topo-bg border-y border-border py-32">
            <div className="mx-auto max-w-[1400px] px-6 md:px-10">
              <h2 className="font-display text-6xl tracking-wider md:text-8xl">
                {t.home.whyTitle.toUpperCase()}
              </h2>
              <p className="font-serif-display text-5xl italic text-accent md:text-6xl">{t.home.whyHighlight}</p>
              <div className="mt-16 grid gap-5 sm:grid-cols-2">
                {t.home.whyItems.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-2xl border border-border bg-cream p-8"
                  >
                    <p className="font-display text-xl tracking-wide text-accent">{item.title}</p>
                    <p className="mt-3 text-muted">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Companies */}
          <section className="section-dark py-16">
            <div className="mx-auto max-w-[1400px] px-6 text-center md:px-10">
              <p className="text-xs uppercase tracking-[0.4em] text-muted">
                {t.home.experienceTitle} {t.home.experienceHighlight}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-8 md:gap-14">
                {t.companies.map((company) => (
                  <span key={company} className="font-display text-lg tracking-widest text-white/50 transition-colors hover:text-accent md:text-xl">
                    {company.toUpperCase()}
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
            dark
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

          {/* Store / CTA — cream collage style like Lando champion section */}
          <section className="section-light topo-bg py-32">
            <div className="mx-auto max-w-[1400px] px-6 md:px-10">
              <div className="grid items-center gap-12 lg:grid-cols-2">
                <div>
                  <p className="font-display text-5xl tracking-wider md:text-7xl">REMOTE</p>
                  <p className="font-serif-display text-5xl italic text-accent md:text-7xl">Web Developer</p>
                  <p className="mt-6 max-w-md text-muted">{t.home.contactDesc}</p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <a href={links.email} className="btn-accent">{t.brand.ctaPrimary}</a>
                    <Link href="/services" className="btn-accent-outline">{t.home.exploreServices}</Link>
                  </div>
                </div>
                <div className="relative h-80 overflow-hidden rounded-2xl lg:h-96">
                  <Image src={brand.profileImage} alt="Muhammad Triargi" fill className="object-cover object-top" />
                </div>
              </div>
            </div>
          </section>

          {/* Socials fan — Lando style */}
          <section className="section-light topo-bg py-32">
            <div className="mx-auto max-w-[1400px] px-6 text-center md:px-10">
              <div className="mx-auto mb-4 h-12 w-12 rounded-full border border-border" />
              <h2 className="font-serif-display text-4xl md:text-6xl">
                {t.home.threadsTitle} <span className="italic text-accent">{t.home.threadsHighlight}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-muted">{t.home.threadsDesc}</p>
              <SocialFan />
              <a
                href={links.threads}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block font-display text-sm tracking-[0.3em] text-accent hover:opacity-70"
              >
                @mtriargi →
              </a>
            </div>
          </section>
        </motion.main>
      )}
    </>
  );
}
