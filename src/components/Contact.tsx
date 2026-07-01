"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import linkedinLogo from "@/assets/brands/linkedin.svg";
import { availabilityPersona, siteConfig } from "@/data/resumeData";
import { MagneticButton } from "./MagneticButton";
import { SectionReveal } from "./SectionReveal";
import { GlowCard } from "./motion/GlowCard";
import { EASE_CINEMATIC } from "@/lib/motion";

const LINKEDIN_DISPLAY = "linkedin.com/in/muhammad-triargi";
const CALENDLY_DISPLAY = "calendly.com/muhammadtriargi";

function ContactRow({
  label,
  href,
  value,
  external = false,
  brandIcon = false,
  icon,
}: {
  label: string;
  href: string;
  value: string;
  external?: boolean;
  brandIcon?: boolean;
  icon: ReactNode;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group/contact-row flex cursor-pointer items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 transition-all duration-300 hover:border-accent-cyan/20 hover:bg-accent-cyan/[0.04] hover:shadow-[0_0_0_1px_rgba(0,194,255,0.05),0_8px_24px_rgba(0,194,255,0.04)]"
      data-cursor="link"
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-background/40 transition-all duration-300 group-hover/contact-row:border-accent-cyan/35 group-hover/contact-row:shadow-[0_0_14px_rgba(0,194,255,0.1)] ${
          brandIcon
            ? "group-hover/contact-row:bg-background/55"
            : "text-accent-cyan/85 group-hover/contact-row:bg-accent-cyan/[0.08] group-hover/contact-row:text-accent-cyan"
        }`}
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="contact-row-label block text-[10px] font-medium tracking-[0.08em] text-muted/70 transition-colors duration-300 group-hover/contact-row:text-muted/85">
          {label}
        </span>
        <span className="contact-safe-text contact-row-value mt-0.5 block text-sm text-foreground/90 transition-colors duration-300 group-hover/contact-row:text-accent-cyan">
          {value}
        </span>
      </span>
      <span
        className="shrink-0 translate-x-[-3px] text-accent-cyan/0 transition-all duration-300 group-hover/contact-row:translate-x-0 group-hover/contact-row:text-accent-cyan/55"
        aria-hidden
      >
        <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 8h9M9 5l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  );
}

export function Contact() {
  return (
    <>
      <section
        id="contact"
        className="section-padding relative overflow-hidden bg-soft-bg pb-[clamp(3.25rem,7.5vw,5.5rem)]"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_12%_100%,rgba(0,194,255,0.06),transparent_55%),radial-gradient(ellipse_50%_45%_at_88%_0%,rgba(182,255,59,0.04),transparent_50%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-14 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,28rem)]">
            <SectionReveal className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">Contact</p>
              <h2 className="mt-3 font-heading text-3xl font-bold leading-tight md:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
                Let&apos;s Build Something Meaningful
              </h2>
              <p className="contact-safe-text mt-4 text-base leading-relaxed text-muted md:text-[1.05rem]">
                {availabilityPersona.contactIntro}
              </p>
              <p className="contact-safe-text mt-3 text-sm leading-relaxed text-muted/85 md:text-[0.95rem]">
                {availabilityPersona.contactAiNote}
              </p>
              <p className="contact-safe-text mt-3 text-sm text-muted/80">
                {availabilityPersona.contactReach}
              </p>
              <p className="contact-safe-text mt-2 text-sm text-muted/72">
                {availabilityPersona.contactLocationNote}
              </p>
            </SectionReveal>

            <motion.div
              initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
            >
              <GlowCard tilt={false} glowColor="cyan" dataCursor="card-subtle" className="rounded-2xl">
                <div className="glass-card rounded-2xl border border-accent-cyan/10 p-5 md:p-6">
                  <p className="contact-card-heading mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted/65">
                    Availability
                  </p>
                  <ul className="mb-5 flex flex-wrap gap-2">
                    {availabilityPersona.chips.map((chip) => (
                      <li
                        key={chip.label}
                        className={
                          chip.variant === "ai" ? "contact-chip contact-chip--ai" : "contact-chip"
                        }
                      >
                        {chip.label}
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-0.5">
                    <ContactRow
                      label="Email"
                      href={`mailto:${siteConfig.email}`}
                      value={siteConfig.email}
                      icon={
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <path d="M2 7l10 7 10-7" strokeLinecap="round" />
                        </svg>
                      }
                    />
                    <ContactRow
                      label="LinkedIn"
                      href={siteConfig.linkedin}
                      value={LINKEDIN_DISPLAY}
                      external
                      brandIcon
                      icon={
                        <Image
                          src={linkedinLogo}
                          alt=""
                          width={18}
                          height={18}
                          unoptimized
                          className="h-[18px] w-[18px]"
                        />
                      }
                    />
                    <ContactRow
                      label="Calendly"
                      href={siteConfig.calendly}
                      value={CALENDLY_DISPLAY}
                      external
                      icon={
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
                          <rect x="3" y="4" width="18" height="18" rx="2" />
                          <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
                        </svg>
                      }
                    />
                    <ContactRow
                      label="Phone"
                      href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                      value={siteConfig.phone}
                      icon={
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
                          <path
                            d="M6.5 4h2l1.5 5-2 1.2a11 11 0 005.3 5.3L14.5 14l5 1.5v2a2 2 0 01-2.1 2 18.5 18.5 0 01-8.4-2.7A18.5 18.5 0 014.3 6.1 2 2 0 016.5 4z"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      }
                    />
                  </div>

                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    <MagneticButton href={`mailto:${siteConfig.email}`} variant="primary" fullWidth>
                      Email Me
                    </MagneticButton>
                    <MagneticButton href={siteConfig.calendly} variant="outline" external fullWidth>
                      Book a Call
                    </MagneticButton>
                    <MagneticButton
                      href={siteConfig.resumeUrl}
                      variant="outline"
                      external
                      fullWidth
                      className="sm:col-span-2"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 3v12M7 10l5 5 5-5M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Download Resume
                    </MagneticButton>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          </div>

          <motion.p
            className="contact-safe-text mt-9 text-center font-mono text-[11px] tracking-[0.08em] text-muted/72 lg:mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5, ease: EASE_CINEMATIC }}
          >
            Looking forward to meaningful work and strong teams.
          </motion.p>
        </div>
      </section>

      <footer className="border-t border-border py-8 pb-24 lg:pb-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center md:flex-row md:px-8 md:text-left">
          <p className="contact-safe-text text-sm text-muted">
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>
          <p className="contact-safe-text text-xs text-muted/70">
            Campaign Performance · CRM Lifecycle · Applied AI Workflows · Data-Driven Execution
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
