"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import portrait from "@/assets/portrait/argi-portrait.png";
import { availabilityPersona, heroMetrics, siteConfig } from "@/data/resumeData";
import { MagneticButton } from "./MagneticButton";
import { StaggerText, BlurReveal } from "./motion/StaggerText";
import { PortraitFrame } from "./motion/PortraitFrame";
import { HeroScrollCue } from "./motion/HeroScrollCue";
import { HeroBrandMarquee } from "./motion/HeroBrandMarquee";
import { MetricBadge, MetricChip } from "./MetricBadge";
import { MetricConnectors } from "./motion/MetricConnectors";
import { HeroSpotlight } from "./motion/HeroSpotlight";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { EASE_CINEMATIC } from "@/lib/motion";
import { handleHashLinkClick } from "@/lib/scroll-nav";

/** Orbit portrait: tight framing, clear of face & lower torso */
const metricPositions = [
  { top: "10%", left: "-7%" },
  { top: "10%", right: "-5%" },
  { bottom: "24%", left: "-14%" },
  { bottom: "14%", right: "-2%" },
  { top: "50%", right: "-6%" },
];

const floatDurations = [5.8, 6.0, 6.2, 6.0, 6.4];
const floatRanges = [2, 2, 3, 3, 3];

export function Hero({ fromLoader = false }: { fromLoader?: boolean }) {
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const heroRef = useRef<HTMLElement>(null);
  const portraitAreaRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightX = useMotionValue(0);
  const spotlightY = useMotionValue(0);
  const spotlightOpacity = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });
  const springSpotlightX = useSpring(spotlightX, { stiffness: 48, damping: 26, mass: 0.9 });
  const springSpotlightY = useSpring(spotlightY, { stiffness: 48, damping: 26, mass: 0.9 });
  const springSpotlightOpacity = useSpring(spotlightOpacity, {
    stiffness: 90,
    damping: 32,
  });
  const showSpotlight = isDesktop && !reduced;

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

  const handleHeroMove = (e: MouseEvent<HTMLElement>) => {
    if (!showSpotlight || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    spotlightX.set(e.clientX - rect.left);
    spotlightY.set(e.clientY - rect.top);
    spotlightOpacity.set(1);
  };

  const handleHeroLeave = () => {
    spotlightOpacity.set(0);
  };

  const portraitDelay = fromLoader ? 0.72 : 0;
  const metricBaseDelay = fromLoader ? 0.35 : 0;

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={showSpotlight ? handleHeroMove : undefined}
      onMouseLeave={showSpotlight ? handleHeroLeave : undefined}
      className="hero-section relative min-h-0 overflow-x-clip overflow-y-visible pt-[5.25rem] pb-[calc(7.5rem+env(safe-area-inset-bottom,0px))] sm:pt-24 md:pt-[8.5rem] md:pb-32 lg:min-h-screen lg:pt-[9rem] lg:pb-36"
    >
      {/* Background depth */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {showSpotlight && (
          <HeroSpotlight
            x={springSpotlightX}
            y={springSpotlightY}
            opacity={springSpotlightOpacity}
          />
        )}
        {/* Subtle left ambient: single glow only */}
        <div
          className="absolute left-[-5%] top-[12%] max-lg:opacity-70"
          style={{
            width: "min(70vw, 640px)",
            height: "min(60vw, 520px)",
            background:
              "radial-gradient(ellipse 58% 52% at 32% 38%, rgba(0,194,255,0.045) 0%, rgba(11,17,24,0.2) 42%, transparent 72%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Cpath d='M0 520 Q300 500 600 480 T1200 440' stroke='rgba(0,194,255,0.06)' fill='none' stroke-width='1'/%3E%3Cpath d='M0 600 Q400 580 800 560 T1200 520' stroke='rgba(107,231,255,0.04)' fill='none' stroke-width='1' stroke-dasharray='4 8'/%3E%3C/svg%3E")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div
          className="absolute right-[-10%] top-[10%] -translate-y-1/4 max-lg:hidden"
          style={{
            width: "min(80vw, 900px)",
            height: "min(80vw, 900px)",
            background:
              "radial-gradient(ellipse 50% 45% at 55% 48%, rgba(0,194,255,0.09) 0%, rgba(0,194,255,0.03) 42%, transparent 70%)",
          }}
        />
        <div className="hero-vignette absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-12 items-center gap-4 sm:gap-8 lg:gap-12 xl:gap-16">
          {/* Left: 6 columns */}
          <div className="relative z-20 order-1 col-span-12 lg:col-span-6">
            {reduced ? (
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-accent-lime/80 sm:mb-5 sm:text-[11px] sm:tracking-[0.32em]">
                {siteConfig.headlineLine}
              </p>
            ) : (
              <motion.p
                className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-accent-lime/80 sm:mb-5 sm:text-[11px] sm:tracking-[0.32em]"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5, ease: EASE_CINEMATIC }}
              >
                {siteConfig.headlineLine}
              </motion.p>
            )}

            <h1 className="hero-headline max-w-[720px] font-heading font-bold leading-[1.08] tracking-[-0.02em] sm:leading-[1.04] lg:leading-[1.02]">
              <StaggerText
                delay={0.28}
                as="span"
                segments={[
                  { text: "I build " },
                  { text: "growth systems", highlight: true },
                  { text: " that connect strategy, product, data, and execution." },
                ]}
              />
            </h1>

            <BlurReveal
              className="hero-subcopy mt-3 max-w-full text-[0.875rem] leading-[1.6] text-muted sm:mt-5 sm:max-w-[620px] sm:text-base sm:leading-[1.7] md:text-[1.05rem]"
              delay={0.75}
            >
              Campaign Performance and Growth Analytics professional with 5+ years across
              e-commerce, retail, FMCG, and digital consumer businesses. Experienced in CRM
              lifecycle, campaign operations, segmentation, and cross-functional execution,
              with a track record of 70B+ monthly GMV, +379% transaction growth, and 14.8%
              CRM reactivation conversion.
            </BlurReveal>

            <BlurReveal
              className="contact-safe-text hero-subcopy mt-3 max-w-full text-[0.8125rem] leading-[1.55] text-muted/88 sm:max-w-[620px] sm:text-sm sm:leading-[1.65]"
              delay={0.88}
            >
              {availabilityPersona.heroAiNote}
            </BlurReveal>

            <motion.div
              className="hero-cta-group mt-5 flex flex-col sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 lg:gap-4"
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduced ? 0 : 0.95, duration: 0.55, ease: EASE_CINEMATIC }}
            >
              <MagneticButton
                href="#case-studies"
                variant="primary"
                fullWidth
                className="hero-cta sm:!w-auto"
              >
                View Case Studies
              </MagneticButton>
              <MagneticButton
                href={siteConfig.resumeUrl}
                variant="outline"
                external
                fullWidth
                className="hero-cta sm:!w-auto"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3v12M7 10l5 5 5-5M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Download Resume
              </MagneticButton>
              <a
                href="#contact"
                className="hero-cta-text-link inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-medium text-muted transition-colors hover:text-accent-cyan lg:hidden"
                onClick={(e) => handleHashLinkClick(e, "#contact")}
              >
                <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent-cyan/70 after:transition-transform hover:after:scale-x-100">
                  Contact Me
                </span>
                <span aria-hidden>→</span>
              </a>
              <div className="hidden lg:contents">
                <MagneticButton
                  href="#contact"
                  variant="ghost"
                  className="hero-cta hero-cta--ghost self-start"
                >
                  <span className="cta-btn__ghost-inner inline-flex items-center gap-1.5">
                    <span className="cta-btn__ghost-label relative">Contact Me</span>
                    <span className="cta-btn__ghost-arrow" aria-hidden>
                      →
                    </span>
                  </span>
                </MagneticButton>
              </div>
            </motion.div>
          </div>

          {/* Right: 5 columns, offset for breathing room */}
          <div
            className="hero-portrait-col order-2 col-span-12 lg:col-span-5 lg:col-start-7"
            ref={portraitAreaRef}
            onMouseMove={isDesktop && !reduced ? handlePortraitMove : undefined}
            onMouseLeave={isDesktop && !reduced ? handlePortraitLeave : undefined}
          >
            <motion.div
              className="hero-visual-composition relative mx-auto w-full max-w-[min(100%,300px)] sm:max-w-[320px] md:max-w-[360px] lg:mx-auto lg:max-w-[600px]"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: portraitDelay,
                duration: 0.6,
                ease: EASE_CINEMATIC,
              }}
            >
              <PortraitFrame
                src={portrait}
                alt="Muhammad Triargi"
                mouseX={springX}
                mouseY={springY}
              />

              <MetricConnectors baseDelay={portraitDelay + metricBaseDelay} />

              {!reduced &&
                heroMetrics.map((metric, i) => (
                  <MetricBadge
                    key={metric.label}
                    value={metric.value}
                    label={metric.label}
                    tooltip={metric.tooltip}
                    href={metric.href}
                    position={metricPositions[i]}
                    delay={metricBaseDelay + i * 0.1}
                    floatDuration={floatDurations[i]}
                    floatRange={floatRanges[i]}
                    parallaxFactor={metric.parallax}
                    mouseX={springX}
                    mouseY={springY}
                    parallax={isDesktop}
                  />
                ))}
            </motion.div>

            {/* Mobile: horizontal scroll chips */}
            <div className="hero-metrics-scroll relative mt-3 lg:hidden">
              <div className="hero-metrics-scroll__fade-left" aria-hidden />
              <div className="hero-metrics-scroll__fade-right" aria-hidden />
              <div className="hero-metrics-scroll__track">
                {heroMetrics.map((m, i) => (
                  <MetricChip
                    key={m.label}
                    value={m.value}
                    label={m.label}
                    tooltip={m.tooltip}
                    href={m.href}
                    delay={metricBaseDelay + i * 0.06}
                    compact
                    className="hero-metrics-scroll__chip"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <HeroScrollCue />
      <div className="hero-marquee-wrap absolute bottom-0 left-0 right-0 z-10 w-full">
        <HeroBrandMarquee />
      </div>
    </section>
  );
}
