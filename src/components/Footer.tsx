"use client";

import Link from "next/link";
import { navLinks, socials, brand } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-border bg-surface/30">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-4xl font-bold">
              <span className="text-accent">{brand.signature}</span>
            </p>
            <p className="mt-2 text-sm text-muted">{t.brand.nickname}</p>
            <p className="mt-4 max-w-xs text-muted">{t.brand.footerTagline}</p>
            <a href={`mailto:${brand.businessEmail}`} className="mt-6 inline-block text-sm text-accent hover:underline">
              {brand.businessEmail}
            </a>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted">{t.footer.pages}</p>
            <nav className="mt-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm transition-colors hover:text-accent">
                  {t.nav[link.key]}
                </Link>
              ))}
              <Link href="/resume" className="text-sm transition-colors hover:text-accent">
                {t.nav.resume}
              </Link>
            </nav>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted">{t.footer.follow}</p>
            <nav className="mt-4 flex flex-col gap-3">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:text-accent">
                  {s.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {t.brand.name}. {t.footer.rights}
          </p>
          <div className="flex gap-6 text-xs text-muted">
            <Link href="#" className="hover:text-foreground">{t.footer.privacy}</Link>
            <Link href="#" className="hover:text-foreground">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
