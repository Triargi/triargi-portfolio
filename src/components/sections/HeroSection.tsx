"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { brand, heroBadges, heroTools } from "@/data/content";
import { MagneticButton } from "@/components/argi/MagneticButton";
import { LimeStroke } from "@/components/argi/LimeStroke";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-char", {
        y: 120,
        opacity: 0,
        rotateX: -40,
        duration: 1.2,
        stagger: 0.04,
        ease: "power4.out",
        delay: 0.6,
      });
      gsap.from(".hero-side", {
        x: 80,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
        delay: 1,
      });
      gsap.from(".hero-badge", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        delay: 1.4,
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const name = brand.name.toUpperCase();

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden pt-28 pb-20 md:pt-32"
    >
      <div className="absolute inset-0 topo-bg opacity-30" />
      <motion.div
        className="absolute top-1/3 right-0 h-96 w-96 rounded-full bg-accent/10 blur-[120px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-8">
        <div className="perspective-[1000px]">
          <motion.p
            className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-muted"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Hey, I&apos;m
          </motion.p>

          <h1 className="font-display text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.95] font-normal uppercase">
            {name.split("").map((char, i) => (
              <span key={i} className="hero-char inline-block" style={{ transformStyle: "preserve-3d" }}>
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-lg text-sm uppercase tracking-[0.15em] text-muted md:text-base"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            {brand.tagline}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <MagneticButton href="#projects" variant="solid">
              View My Work ↗
            </MagneticButton>
            <MagneticButton href={`mailto:${brand.email}`} variant="outline">
              Download CV
            </MagneticButton>
          </motion.div>

          <motion.div
            className="mt-14 flex flex-wrap gap-6 border-t border-border pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
          >
            {heroTools.map((tool) => (
              <span key={tool} className="text-xs font-medium uppercase tracking-wider text-muted/60 transition-colors hover:text-accent">
                {tool}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="hero-side relative flex justify-center lg:justify-end">
          <div className="relative">
            <LimeStroke
              d="M10 60 C80 10, 150 70, 290 20"
              viewBox="0 0 300 80"
              className="absolute -top-8 -right-4 z-0 w-48 opacity-80 md:w-64"
              strokeWidth={8}
              delay={1.3}
            />

            <motion.div
              className="relative z-10 overflow-hidden rounded-3xl border border-border"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Image
                src="/images/argi-profile.png"
                alt={brand.name}
                width={480}
                height={560}
                className="h-[420px] w-[340px] object-cover object-top md:h-[520px] md:w-[400px]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </motion.div>

            <div className="absolute -right-4 top-1/4 z-20 flex flex-col gap-3">
              {heroBadges.map((badge) => (
                <motion.div
                  key={badge.label}
                  className="hero-badge glass-card flex items-center gap-2 rounded-full px-4 py-2 text-[10px] uppercase tracking-wider"
                  whileHover={{ x: -4, borderColor: "rgba(204,255,0,0.4)" }}
                >
                  {badge.pulse && (
                    <span className="h-2 w-2 rounded-full bg-accent animate-pulse-dot" />
                  )}
                  {badge.label}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
