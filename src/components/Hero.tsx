"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import Link from "next/link";
import { brand, links } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";
import { TapToLock } from "./TapToLock";
import { Monogram } from "./Monogram";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-el", {
        y: 60,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.2,
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <TapToLock>
      <section
        ref={containerRef}
        className="topo-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-24 pb-16"
      >
        {/* Center monogram mobile */}
        <div className="hero-el mb-6 md:hidden">
          <Monogram size="lg" />
        </div>

        {/* Portrait — Lando centered hero */}
        <div className="hero-el relative mx-auto w-full max-w-lg px-6">
          <div className="relative aspect-[3/4] max-h-[55vh] w-full">
            <Image
              src={brand.profileImage}
              alt="Muhammad Triargi"
              fill
              className="object-cover object-top"
              priority
            />
            <div className="wireframe-overlay absolute inset-0" />
          </div>
        </div>

        {/* Tagline below portrait */}
        <div className="hero-el mt-8 text-center px-6">
          <p className="font-display text-3xl tracking-widest text-[#0a0a0a] md:text-4xl">
            {t.brand.tagline.toUpperCase()}
          </p>
          <p className="mt-2 text-sm text-muted">{t.brand.subtitle}</p>
        </div>

        {/* Next event widget — bottom left like Lando */}
        <div className="hero-el absolute bottom-8 left-6 md:left-10">
          <div className="rounded-xl border border-border bg-cream/80 p-4 backdrop-blur-sm md:min-w-[200px]">
            <p className="text-[10px] uppercase tracking-[0.35em] text-muted">{t.hero.nextLabel}</p>
            <p className="font-display mt-1 text-lg tracking-wide text-[#0a0a0a]">{t.hero.nextValue}</p>
            <p className="mt-1 text-xs text-muted">{t.hero.nextDetail}</p>
          </div>
        </div>

        {/* CTAs bottom right */}
        <div className="hero-el absolute bottom-8 right-6 flex flex-col gap-3 md:right-10">
          <a href={links.email} className="btn-accent text-center">
            {t.brand.ctaPrimary}
          </a>
          <a href={brand.calendly} target="_blank" rel="noopener noreferrer" className="btn-accent-outline text-center bg-cream/80 backdrop-blur-sm">
            {t.brand.ctaSecondary}
          </a>
        </div>

        {/* Since badge */}
        <p className="hero-el absolute top-28 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted md:top-32">
          {t.brand.since}
        </p>
      </section>
    </TapToLock>
  );
}
