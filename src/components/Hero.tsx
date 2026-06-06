"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import portrait from "@/assets/portrait/argi-portrait.png";
import { heroMetrics, siteConfig } from "@/data/resumeData";
import { MagneticButton } from "./MagneticButton";
import { StaggerText, BlurReveal } from "./motion/StaggerText";
import { AnimatedBackground } from "./motion/AnimatedBackground";
import { PortraitFrame } from "./motion/PortraitFrame";
import { FloatingMetric } from "./motion/FloatingMetric";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { EASE_CINEMATIC } from "@/lib/motion";

const floatingPositions = [
  { top: "8%", left: "-8%" },
  { top: "15%", right: "-12%" },
  { bottom: "35%", left: "-15%" },
  { bottom: "20%", right: "-10%" },
  { top: "45%", right: "-18%" },
];

export function Hero() {
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const portraitAreaRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 28 });
  const portraitX = useTransform(springX, [-1, 1], [-6, 6]);
  const portraitY = useTransform(springY, [-1, 1], [-4, 4]);

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || reduced || !portraitAreaRef.current) return;
    const rect = portraitAreaRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24"
    >
      <AnimatedBackground variant="hero" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-1">
            <motion.p
              className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-accent-lime"
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.2, duration: 0.6, ease: EASE_CINEMATIC }}
            >
              Growth Strategy • Product Operations • Insights
            </motion.p>

            <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-[3.25rem]">
              <StaggerText
                delay={0.35}
                as="span"
                segments={[
                  { text: "I build " },
                  { text: "growth systems", highlight: true },
                  { text: " that connect strategy, product, data, and execution." },
                ]}
              />
            </h1>

            <BlurReveal className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg" delay={0.85}>
              Growth & Product Strategist with 5+ years across e-commerce, retail, and FMCG.
              Experienced in scaling campaign GMV, optimizing multi-channel performance, building
              product operations frameworks, and turning business insights into execution-ready
              systems.
            </BlurReveal>

            <motion.div
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 1.05, duration: 0.65, ease: EASE_CINEMATIC }}
            >
              <MagneticButton href="#case-studies" variant="primary" fullWidth className="sm:w-auto">
                View Case Studies
              </MagneticButton>
              <MagneticButton href={siteConfig.resumeUrl} variant="outline" external fullWidth className="sm:w-auto">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3v12M7 10l5 5 5-5M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Download Resume
              </MagneticButton>
              <MagneticButton href="#contact" variant="outline" fullWidth className="sm:w-auto">
                Contact Me
              </MagneticButton>
            </motion.div>

            <div className="mt-10 flex gap-3 overflow-x-auto pb-2 scrollbar-hide lg:hidden">
              {heroMetrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  className="glass-card shrink-0 rounded-xl px-4 py-2.5"
                  initial={{ opacity: 0, x: 16, filter: "blur(4px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  transition={{ delay: 1.15 + i * 0.08, ease: EASE_CINEMATIC }}
                  whileTap={{ scale: 0.96 }}
                >
                  <span className="font-mono text-xs text-accent-cyan whitespace-nowrap">{m.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div
            className="order-2 flex justify-center lg:justify-end"
            ref={portraitAreaRef}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
          >
            <motion.div
              style={isDesktop && !reduced ? { x: portraitX, y: portraitY } : undefined}
              className="relative w-full max-w-md"
            >
              <PortraitFrame src={portrait} alt="Muhammad Triargi" />

              {!reduced &&
                heroMetrics.map((metric, i) => (
                  <FloatingMetric
                    key={metric.label}
                    label={metric.label}
                    style={floatingPositions[i]}
                    delay={i * 0.12}
                    index={i}
                    mouseX={springX}
                    mouseY={springY}
                    enabled={isDesktop}
                  />
                ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
