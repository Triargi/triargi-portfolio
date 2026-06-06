"use client";

import { brand, navLinks, socials } from "@/data/content";
import { ArgiLogo } from "./ArgiLogo";

export function ArgiFooter() {
  return (
    <footer className="relative border-t border-border bg-background py-16">
      <div className="absolute inset-0 topo-bg opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div>
            <ArgiLogo size="md" />
            <p className="mt-4 max-w-xs text-sm text-muted">{brand.subtitle}</p>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted">Navigate</p>
              <ul className="space-y-2">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-sm text-foreground/70 transition-colors hover:text-accent">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted">Social</p>
              <ul className="space-y-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-foreground/70 transition-colors hover:text-accent"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 text-xs text-muted md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <p>Built with Next.js, GSAP & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
