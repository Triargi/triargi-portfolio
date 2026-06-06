"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { workflow } from "@/data/content";
import { Reveal } from "@/components/argi/Reveal";
import { TextReveal } from "@/components/argi/TextReveal";

gsap.registerPlugin(ScrollTrigger);

export function WorkflowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const ctx = gsap.context(() => {
      gsap.from(line, {
        scaleY: 0,
        transformOrigin: "top",
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding relative">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Process</p>
        </Reveal>
        <TextReveal text="How I Work" className="font-display mt-4 text-4xl uppercase md:text-6xl" />

        <div className="relative mt-20">
          <div
            ref={lineRef}
            className="absolute left-6 top-0 hidden h-full w-px bg-accent/30 md:block"
          />

          <div className="space-y-16">
            {workflow.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.15}>
                <div className="group relative flex gap-8 md:gap-16">
                  <span className="font-display shrink-0 text-5xl text-accent/40 transition-colors group-hover:text-accent md:text-7xl">
                    {step.step}
                  </span>
                  <div className="pt-2">
                    <h3 className="font-display text-2xl uppercase md:text-3xl">{step.title}</h3>
                    <p className="mt-3 max-w-xl text-muted">{step.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
