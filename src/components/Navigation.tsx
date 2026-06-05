"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, brand, links } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";
import { LanguageToggle } from "./LanguageToggle";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { t } = useTranslation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "border-b border-border bg-background/80 backdrop-blur-xl" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="font-display text-lg font-bold tracking-tight">
            <span className="text-accent">{brand.signature}</span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs uppercase tracking-widest transition-colors hover:text-accent ${
                  pathname === link.href ? "text-accent" : "text-muted"
                }`}
              >
                {t.nav[link.key]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageToggle />
            <Link
              href="/resume"
              className="hidden rounded-full border border-accent/30 px-4 py-1.5 text-xs uppercase tracking-widest text-accent transition-all hover:bg-accent hover:text-background sm:block"
            >
              {t.nav.resume}
            </Link>
            <a
              href={links.email}
              className="hidden rounded-full bg-accent px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-background transition-transform hover:scale-105 md:block"
            >
              {t.brand.ctaPrimary}
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="flex flex-col gap-1.5 lg:hidden"
              aria-label="Toggle menu"
            >
              <span className={`block h-0.5 w-6 bg-foreground transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-6 bg-foreground transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-6 bg-foreground transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-background lg:hidden"
          >
            <nav className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.div key={link.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link
                    href={link.href}
                    className={`font-display text-2xl font-bold uppercase tracking-wider ${
                      pathname === link.href ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {t.nav[link.key]}
                  </Link>
                </motion.div>
              ))}
              <Link href="/resume" className="mt-2 text-sm uppercase tracking-widest text-accent">
                {t.nav.resume}
              </Link>
              <a href={links.email} className="mt-4 rounded-full bg-accent px-6 py-2 text-sm uppercase tracking-widest text-background">
                {t.brand.ctaPrimary}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
