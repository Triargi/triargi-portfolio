"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, links } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";
import { LanguageToggle } from "./LanguageToggle";
import { Monogram } from "./Monogram";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const pathname = usePathname();
  const { t } = useTranslation();

  useEffect(() => {
    const onScroll = () => {
      const footer = document.getElementById("site-footer");
      if (footer) {
        const rect = footer.getBoundingClientRect();
        setDark(rect.top < window.innerHeight * 0.5);
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const textColor = dark ? "text-white" : "text-[#0a0a0a]";
  const lineColor = dark ? "bg-white" : "bg-[#0a0a0a]";

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-5 md:px-10">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between">
          {/* Stacked logo — Lando style */}
          <Link href="/" className={`font-display leading-none ${textColor} transition-colors duration-300`}>
            <span className="block text-lg tracking-widest md:text-xl">MUHAMMAD</span>
            <span className="block text-lg tracking-widest md:text-xl">TRIARGI</span>
          </Link>

          {/* Center monogram */}
          <Link href="/" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
            <Monogram size="md" />
          </Link>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <LanguageToggle dark={dark} />
            <Link href="/resume" className="btn-accent hidden sm:inline-flex">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              {t.nav.resume}
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className={`flex flex-col justify-center gap-[5px] rounded-lg p-2 ${dark ? "border border-border-dark" : ""}`}
              aria-label="Menu"
            >
              <span className={`block h-[2px] w-6 transition-all ${lineColor} ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`block h-[2px] w-6 transition-all ${lineColor} ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex bg-dark topo-bg-dark"
          >
            <div className="flex w-full">
              {/* Pages column — Lando footer nav style */}
              <div className="flex flex-1 flex-col justify-center px-10 md:px-20">
                <p className="mb-8 text-xs uppercase tracking-[0.4em] text-muted">Pages</p>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link, i) => (
                    <motion.div key={link.href} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                      <Link
                        href={link.href}
                        className={`font-display text-4xl tracking-wider transition-colors hover:text-accent md:text-5xl ${
                          pathname === link.href ? "text-accent" : "text-white"
                        }`}
                      >
                        {t.nav[link.key]}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>

              {/* Follow column */}
              <div className="hidden flex-1 flex-col justify-center border-l border-border-dark px-10 md:flex md:px-20">
                <p className="mb-8 text-xs uppercase tracking-[0.4em] text-muted">Follow On</p>
                <nav className="flex flex-col gap-4">
                  {["LinkedIn", "GitHub", "Threads", "Email"].map((label, i) => {
                    const hrefs: Record<string, string> = {
                      LinkedIn: links.linkedin,
                      GitHub: links.github,
                      Threads: links.threads,
                      Email: links.email,
                    };
                    return (
                      <motion.a
                        key={label}
                        href={hrefs[label]}
                        target={label !== "Email" ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="font-display text-4xl tracking-wider text-white transition-colors hover:text-accent"
                      >
                        {label}
                      </motion.a>
                    );
                  })}
                </nav>
              </div>
            </div>

            <button onClick={() => setOpen(false)} className="absolute top-6 right-6 font-display text-sm text-muted hover:text-white">
              CLOSE ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
