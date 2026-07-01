"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, siteConfig } from "@/data/resumeData";
import { MTLogo } from "@/components/brand/MTLogo";
import { MagneticButton } from "./MagneticButton";
import { handleHashLinkClick, scrollToTop } from "@/lib/scroll-nav";

export function Navigation({ fromLoader = false }: { fromLoader?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");
  const clickLockRef = useRef<string | null>(null);
  const clickLockTimerRef = useRef<number | null>(null);

  const setActiveFromClick = (href: string) => {
    clickLockRef.current = href;
    setActiveSection(href);

    if (clickLockTimerRef.current !== null) {
      window.clearTimeout(clickLockTimerRef.current);
    }
    clickLockTimerRef.current = window.setTimeout(() => {
      clickLockRef.current = null;
      clickLockTimerRef.current = null;
    }, 1400);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...navLinks.map((l) => l.href.replace("#", ""))];
    const ratios = new Map<string, number>();

    const pickActive = () => {
      if (clickLockRef.current) return;

      let bestId = "";
      let bestRatio = 0;

      ratios.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      });

      if (bestId && bestRatio > 0) {
        setActiveSection(`#${bestId}`);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        pickActive();
      },
      {
        rootMargin: "-18% 0px -52% 0px",
        threshold: [0, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 1],
      }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      if (clickLockTimerRef.current !== null) {
        window.clearTimeout(clickLockTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.55,
          delay: fromLoader ? 0.42 : 0.2,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="mx-auto max-w-[1440px] px-4 pt-2 sm:px-6 md:pt-3 lg:px-10">
          <div
            className={`glass-nav relative flex h-16 items-center justify-between gap-3 px-3.5 lg:grid lg:h-[66px] lg:grid-cols-[1fr_auto_1fr] lg:justify-normal lg:gap-0 lg:px-4 ${
              scrolled ? "glass-nav--scrolled" : ""
            }`}
          >
            <a
              href="/"
              className="glass-nav__brand group min-w-0 shrink lg:justify-self-start"
              data-cursor="nav"
              aria-label="Muhammad Triargi, scroll to top"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
            >
              <span className="glass-nav__logo-mark">
                <MTLogo
                  size={30}
                  label="Muhammad Triargi"
                  className="transition-transform duration-300 group-hover:scale-[1.02] lg:scale-100"
                />
              </span>
              <span className="glass-nav__brand-name hidden font-heading text-[12px] font-medium tracking-wide text-foreground/88 min-[400px]:inline lg:text-[13px]">
                {siteConfig.name}
              </span>
            </a>

            <nav className="hidden items-center gap-4 lg:flex lg:justify-self-center xl:gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`nav-link whitespace-nowrap text-[13px] tracking-[0.01em] ${
                    activeSection === link.href ? "nav-link--active" : "text-muted"
                  }`}
                  data-cursor="nav"
                  onClick={(e) => {
                    setActiveFromClick(link.href);
                    handleHashLinkClick(e, link.href);
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2 lg:justify-self-end">
              <div className="hidden lg:flex">
                <MagneticButton
                  href={siteConfig.resumeUrl}
                  variant="outline"
                  external
                  className="glass-nav__resume !rounded-[8px] !px-2.5 !py-[6px] !text-[12px] !font-medium"
                >
                  <DownloadIcon />
                  Resume
                </MagneticButton>
              </div>

              <button
                type="button"
                className={`glass-nav__menu hidden max-lg:flex ${menuOpen ? "glass-nav__menu--open" : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                <span className="flex flex-col gap-1.5">
                  <span
                    className={`block h-0.5 w-5 bg-foreground/90 transition-transform duration-300 ${
                      menuOpen ? "translate-y-2 rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`block h-0.5 w-5 bg-foreground/90 transition-opacity duration-300 ${
                      menuOpen ? "opacity-0" : ""
                    }`}
                  />
                  <span
                    className={`block h-0.5 w-5 bg-foreground/90 transition-transform duration-300 ${
                      menuOpen ? "-translate-y-2 -rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="glass-nav-mobile fixed inset-0 z-40 flex flex-col lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
          >
            <div className="flex flex-1 flex-col items-center justify-center gap-8 px-6 pt-24">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className={`nav-link font-heading text-2xl ${
                    activeSection === link.href ? "nav-link--active" : "text-muted"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={(e) => {
                    setActiveFromClick(link.href);
                    handleHashLinkClick(e, link.href, () => setMenuOpen(false));
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <MagneticButton
                href={siteConfig.resumeUrl}
                variant="outline"
                external
                className="glass-nav__resume !px-6 !py-3"
                onClick={() => setMenuOpen(false)}
              >
                <DownloadIcon />
                Download Resume
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function DownloadIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 3v12M7 10l5 5 5-5M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
