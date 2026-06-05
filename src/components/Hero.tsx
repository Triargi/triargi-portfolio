"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import { brand, nextEvent } from "@/data/content";
import { TapToLock } from "./TapToLock";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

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
      <section
        ref={containerRef}
        className="relative flex min-h-screen items-end overflow-hidden pb-20 pt-32"
      >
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
          <p className="hero-line mb-4 font-mono text-xs uppercase tracking-[0.4em] text-accent">
            {brand.since}
          </p>

          <h1 className="hero-line font-display text-6xl font-extrabold leading-none tracking-tight md:text-8xl lg:text-9xl glow-accent">
            {brand.name.split(" ").map((word, i) => (
              <span key={i} className="block">
                {word}
              </span>
            ))}
          </h1>

          <h2 className="hero-line mt-6 font-display text-xl font-medium text-muted md:text-2xl">
            {brand.tagline}
          </h2>

          <p className="hero-line mt-2 text-sm text-muted/80">{brand.subtitle}</p>

          <div className="hero-line mt-12 flex flex-wrap items-end gap-8">
            <div className="rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-muted">{nextEvent.label}</p>
              <p className="font-display mt-2 text-2xl font-bold text-accent">{nextEvent.name}</p>
              <p className="text-sm text-muted">
                {nextEvent.location} · {new Date(nextEvent.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </p>
            </div>

            <div className="font-display text-6xl font-bold text-accent/20 md:text-8xl">
              {brand.signature}
            </div>
          </div>
        </div>
      </section>
    </TapToLock>
  );
}
