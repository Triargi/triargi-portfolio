"use client";

import Link from "next/link";
import Image from "next/image";
import { navLinks, socials, brand, links } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";
import { Monogram } from "./Monogram";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer id="site-footer" className="section-dark topo-bg-dark border-t-4 border-accent">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10">
        {/* Signature + tagline */}
        <div className="text-center">
          <p className="font-serif-display text-5xl italic text-accent md:text-7xl">Triargi</p>
          <h2 className="font-display mt-6 text-4xl tracking-widest text-white md:text-6xl">
            {t.brand.footerTagline.toUpperCase()}
          </h2>
        </div>

        {/* Center visual */}
        <div className="relative mx-auto my-16 flex max-w-xs justify-center">
          <div className="relative h-48 w-48 overflow-hidden rounded-2xl border border-border-dark">
            <Image src={brand.profileImage} alt="Muhammad Triargi" fill className="object-cover object-top opacity-80" />
          </div>
          <div className="absolute -bottom-4">
            <Monogram size="lg" />
          </div>
        </div>

        {/* Two-column nav like Lando */}
        <div className="grid gap-16 border-t border-border-dark pt-16 md:grid-cols-2">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.4em] text-muted">Pages</p>
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="font-display text-2xl tracking-wider text-white transition-colors hover:text-accent md:text-3xl">
                  {t.nav[link.key]}
                </Link>
              ))}
              <Link href="/resume" className="font-display text-2xl tracking-wider text-accent md:text-3xl">
                {t.nav.resume}
              </Link>
            </nav>
          </div>
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.4em] text-muted">{t.footer.follow}</p>
            <nav className="flex flex-col gap-3">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="font-display text-2xl tracking-wider text-white transition-colors hover:text-accent md:text-3xl">
                  {s.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Companies bar */}
        <div className="mt-16 border-t border-border-dark pt-10">
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-50 md:gap-14">
            {t.companies.map((c) => (
              <span key={c} className="font-display text-sm tracking-widest text-white md:text-base">{c.toUpperCase()}</span>
            ))}
          </div>
        </div>

        {/* Business enquiries CTA */}
        <div className="mt-12 flex justify-center">
          <a href={links.email} className="btn-accent px-10 py-4 text-sm">
            {t.brand.ctaPrimary}
          </a>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border-dark pt-8 text-xs text-muted md:flex-row">
          <p>© {new Date().getFullYear()} {t.brand.name}. {t.footer.rights}</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">{t.footer.privacy}</Link>
            <Link href="#" className="hover:text-white">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
