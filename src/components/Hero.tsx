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
      gsap.from(".hero-portrait", {
        scale: 1.08,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
        delay: 0.5,
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <TapToLock>
      <section ref={containerRef} className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute top-1/4 -right-32 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-accent-secondary/10 blur-[100px]" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="hero-line mb-2 font-mono text-xs uppercase tracking-[0.4em] text-accent">
              {t.brand.available}
            </p>
            <p className="hero-line mb-4 text-sm text-muted">{t.brand.since}</p>

            <h1 className="hero-line font-display text-5xl font-extrabold leading-none tracking-tight glow-accent md:text-6xl lg:text-7xl">
              {t.brand.name}
            </h1>
            <p className="hero-line mt-3 text-lg text-muted">{t.brand.nickname}</p>

            <h2 className="hero-line mt-6 font-display text-xl font-medium text-accent md:text-2xl">
              {t.brand.tagline}
            </h2>
            <p className="hero-line mt-2 max-w-lg text-sm text-muted/80">{t.brand.subtitle}</p>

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

            <div className="hero-line mt-12 rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm md:max-w-md">
              <p className="text-xs uppercase tracking-[0.3em] text-muted">{t.hero.nextLabel}</p>
              <p className="font-display mt-2 text-xl font-bold text-accent">{t.hero.nextValue}</p>
              <p className="text-sm text-muted">{t.hero.nextDetail}</p>
            </div>
          </div>

          <div className="hero-portrait relative mx-auto w-full max-w-sm lg:max-w-md">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/30 to-accent-secondary/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-accent/30 shadow-2xl shadow-accent/10">
              <Image
                src={brand.profileImage}
                alt="Muhammad Triargi"
                width={480}
                height={600}
                className="h-auto w-full object-cover object-top"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-background/90 px-4 py-3 backdrop-blur-md">
              <p className="font-display text-3xl font-bold text-accent">{brand.signature}</p>
            </div>
          </div>
        </div>
      </section>
    </TapToLock>
  );
}
