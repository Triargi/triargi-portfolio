"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/resumeData";
import { MagneticButton } from "./MagneticButton";
import { SectionReveal } from "./SectionReveal";

const contactLinks = [
  {
    label: "Email Me",
    href: `mailto:${siteConfig.email}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 7l10 7 10-7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: siteConfig.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
        <rect x="2" y="2" width="20" height="20" rx="3" />
        <path d="M7 10v7M7 7v.01M12 17v-4a2 2 0 014 0v4M12 10v7" strokeLinecap="round" />
      </svg>
    ),
    external: true,
  },
  {
    label: "GitHub",
    href: siteConfig.github,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    external: true,
  },
];

export function Contact() {
  return (
    <>
      <section id="contact" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <SectionReveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">Contact</p>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight md:text-5xl">
              Let&apos;s build systems that move{" "}
              <span className="text-accent-lime">real business metrics</span>.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-muted">
              Open to growth strategy, product operations, analytics, performance marketing, and
              builder-oriented opportunities.
            </p>
          </SectionReveal>

          <motion.div
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {contactLinks.map((link) => (
              <MagneticButton
                key={link.label}
                href={link.href}
                variant={link.label === "Email Me" ? "primary" : "outline"}
                external={link.external}
              >
                {link.icon}
                {link.label}
              </MagneticButton>
            ))}
            <MagneticButton href={siteConfig.resumeUrl} variant="outline" external>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3v12M7 10l5 5 5-5M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Download Resume
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border py-8 pb-24 lg:pb-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center md:flex-row md:px-8 md:text-left">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>
          <p className="font-mono text-xs text-muted/70">
            Growth Strategy, Product Operations, and Data-Driven Execution
          </p>
          <a
            href="#hero"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent-cyan hover:text-accent-cyan"
            aria-label="Back to top"
            data-magnetic
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </footer>
    </>
  );
}
