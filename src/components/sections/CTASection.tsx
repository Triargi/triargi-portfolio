"use client";

import { brand } from "@/data/content";
import { MagneticButton } from "@/components/argi/MagneticButton";
import { Reveal } from "@/components/argi/Reveal";
import { LimeStroke } from "@/components/argi/LimeStroke";

export function CTASection() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 topo-bg opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(2.5rem,7vw,5rem)] uppercase leading-tight">
            Let&apos;s Build Something
            <br />
            <span className="text-accent lime-text-glow">Great Together</span>
          </h2>
        </Reveal>

        <LimeStroke
          d="M10 25 C150 5, 300 35, 590 15"
          viewBox="0 0 600 40"
          className="mx-auto mt-8 w-full max-w-lg"
          strokeWidth={10}
          delay={0.2}
          triggerOnView
        />

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <MagneticButton href={`mailto:${brand.email}`} variant="solid">
              Let&apos;s Talk ↗
            </MagneticButton>
            <MagneticButton href={brand.calendly} variant="outline" external>
              Book a Call
            </MagneticButton>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-8 text-sm text-muted">
            {brand.email} · {brand.location}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
