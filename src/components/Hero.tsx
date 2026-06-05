"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import Link from "next/link";
import { brand, links } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";
import { TapToLock } from "./TapToLock";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        delay: 0.3,
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <TapToLock>
      <section ref={containerRef} className="relative flex min-h-screen items-end overflow-hidden pb-20 pt-32">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1920&q=80"
            alt="Hero"
            fill
            className="object-cover opacity-40"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
          <p className="hero-line mb-2 font-mono text-xs uppercase tracking-[0.4em] text-accent">
            {t.brand.available}
          </p>
          <p className="hero-line mb-4 text-sm text-muted">{t.brand.since}</p>

          <h1 className="hero-line font-display text-5xl font-extrabold leading-none tracking-tight glow-accent md:text-7xl lg:text-8xl">
            {t.brand.name}
          </h1>
          <p className="hero-line mt-3 text-lg text-muted">{t.brand.nickname}</p>

          <h2 className="hero-line mt-6 font-display text-xl font-medium text-accent md:text-2xl">
            {t.brand.tagline}
          </h2>
          <p className="hero-line mt-2 text-sm text-muted/80">{t.brand.subtitle}</p>

          <div className="hero-line mt-10 flex flex-wrap gap-4">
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
              className="rounded-full border border-accent/40 px-8 py-3 text-sm uppercase tracking-[0.15em] text-accent transition-all hover:bg-accent hover:text-background"
            >
              {t.brand.ctaSecondary}
            </a>
            <Link
              href="/resume"
              className="rounded-full border border-border px-8 py-3 text-sm uppercase tracking-[0.15em] text-muted transition-all hover:border-foreground hover:text-foreground"
            >
              {t.brand.downloadResume}
            </Link>
          </div>

          <div className="hero-line mt-12 flex flex-wrap items-end gap-8">
            <div className="rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-muted">{t.hero.nextLabel}</p>
              <p className="font-display mt-2 text-xl font-bold text-accent">{t.hero.nextValue}</p>
              <p className="text-sm text-muted">{t.hero.nextDetail}</p>
            </div>
            <div className="font-display text-6xl font-bold text-accent/20 md:text-8xl">{brand.signature}</div>
          </div>
        </div>
      </section>
    </TapToLock>
  );
}
