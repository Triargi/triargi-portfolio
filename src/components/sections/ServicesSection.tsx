"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { services } from "@/data/content";
import { Reveal } from "@/components/argi/Reveal";
import { TextReveal } from "@/components/argi/TextReveal";

const icons: Record<string, string> = {
  code: "</>",
  spark: "✦",
  layout: "▦",
  chart: "↗",
};

function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={className}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      {children}
    </motion.div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="section-padding relative bg-surface/30">
      <div className="absolute inset-0 topo-bg opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Services</p>
        </Reveal>
        <TextReveal text="What I Do" className="font-display mt-4 text-4xl uppercase md:text-6xl" />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.1}>
              <TiltCard className="group h-full rounded-2xl border border-border bg-background/50 p-8 transition-colors hover:border-accent/50 hover:shadow-[0_0_40px_rgba(204,255,0,0.08)]">
                <span className="font-mono text-2xl text-accent">{icons[service.icon]}</span>
                <h3 className="mt-6 font-display text-xl uppercase">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{service.desc}</p>
                <motion.span
                  className="mt-6 inline-block text-accent opacity-0 transition-opacity group-hover:opacity-100"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  Learn more →
                </motion.span>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
