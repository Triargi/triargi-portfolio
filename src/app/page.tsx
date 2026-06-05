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
import { brand, timelinePhotos, partners, socials } from "@/data/content";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Preloader onComplete={() => setLoaded(true)} />

      {loaded && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Hero />

          <HorizontalScroll />

          {/* Message Section */}
          <section className="relative py-32">
            <div className="mx-auto max-w-7xl px-6">
              <p className="font-mono text-xs uppercase tracking-[0.4em] text-accent">
                Message from {brand.shortName.toLowerCase()}
              </p>
              <p className="font-display mt-2 text-sm text-muted">{brand.since}</p>

              <div className="mt-12 grid gap-12 lg:grid-cols-2">
                <p className="font-display text-3xl font-medium leading-snug md:text-4xl">
                  <span className="text-accent font-bold">Redefining</span> craft, shipping with{" "}
                  <span className="text-accent font-bold">purpose</span>, bringing it all in every layer.
                  Defining a <span className="text-accent font-bold">legacy</span> in digital — on screen and beyond.
                </p>
                <div>
                  <p className="text-lg text-muted leading-relaxed">{brand.message}</p>
                  <p className="font-display mt-8 text-5xl font-bold text-accent/60">{brand.signature}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Timeline Gallery */}
          <section className="py-20">
            <div className="mx-auto max-w-7xl px-6">
              <blockquote className="font-display mb-16 text-center text-2xl font-medium italic text-muted md:text-3xl">
                &ldquo;{brand.quote}&rdquo;
              </blockquote>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {timelinePhotos.map((photo, i) => (
                  <ParallaxReveal
                    key={photo.location}
                    image={photo.image}
                    location={photo.location}
                    size={photo.size as "large" | "medium" | "small"}
                    index={i}
                  />
                ))}
              </div>

              <p className="mx-auto mt-16 max-w-2xl text-center text-muted">{brand.bio}</p>
            </div>
          </section>

          {/* On Stack / Beyond Code */}
          <SplitSection
            titleTop="ON"
            titleBottom="STACK"
            description="Latest builds, shipped products, and professional work across AI, front end, and design."
            href="/on-stack"
            image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"
          />
          <SplitSection
            titleTop="BEYOND"
            titleBottom="CODE"
            description="Community, content, campaigns, and everything that happens off the IDE."
            href="/beyond-code"
            image="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80"
            reversed
          />

          <ProjectsCarousel />

          {/* Store CTA */}
          <section className="relative overflow-hidden py-32">
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=80"
                alt="Store"
                fill
                className="object-cover opacity-20"
                unoptimized
              />
            </div>
            <div className="relative mx-auto max-w-7xl px-6 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.4em] text-accent">Triargi Store</p>
              <h2 className="font-display mt-4 text-5xl font-bold md:text-7xl">
                Resources for <span className="text-gradient">Builders</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-muted">
                Templates, component libraries, and playbooks — built for developers and marketers who ship fast.
              </p>
              <Link
                href="/store"
                className="mt-10 inline-block rounded-full bg-accent px-8 py-3 text-sm font-medium uppercase tracking-[0.2em] text-background transition-transform hover:scale-105"
              >
                Visit the store
              </Link>
            </div>
          </section>

          {/* Partners */}
          <section className="border-t border-border py-32">
            <div className="mx-auto max-w-7xl px-6">
              <h2 className="font-display text-5xl font-bold md:text-6xl">
                Partners <span className="text-muted/40">&</span>{" "}
                <span className="text-accent">Campaigns</span>
              </h2>
              <p className="mt-4 max-w-xl text-muted">
                Proud to collaborate with teams who share a passion for performance across industries.
              </p>

              <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {partners.slice(0, 6).map((p) => (
                  <div
                    key={p.name}
                    className="group rounded-2xl border border-border bg-surface/50 p-8 transition-all hover:border-accent/40"
                  >
                    <p className="font-display text-2xl font-bold group-hover:text-accent">{p.name}</p>
                    <p className="mt-2 text-sm text-muted">{p.desc}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/partnerships"
                className="mt-12 inline-block text-sm uppercase tracking-[0.3em] text-accent hover:text-foreground"
              >
                View partnerships →
              </Link>
            </div>
          </section>

          {/* Socials */}
          <section className="py-32">
            <div className="mx-auto max-w-7xl px-6 text-center">
              <h2 className="font-display text-5xl font-bold">
                What&apos;s up <span className="text-accent">On Socials</span>
              </h2>
              <p className="mt-4 text-muted">Follow the journey — builds, breakdowns, and behind the scenes.</p>
              <div className="mt-12 flex flex-wrap justify-center gap-6">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-border px-8 py-3 text-sm uppercase tracking-[0.2em] transition-all hover:border-accent hover:text-accent"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </section>
        </motion.main>
      )}
    </>
  );
}
