"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { handleHashLinkClick } from "@/lib/scroll-nav";

const links = [
  { label: "Home", href: "#hero", icon: HomeIcon },
  { label: "About", href: "#about", icon: AboutIcon },
  { label: "Experience", href: "#experience", icon: ExpIcon },
  { label: "Work", href: "#case-studies", icon: WorkIcon },
  { label: "Contact", href: "#contact", icon: ContactIcon },
];

export function MobileNav() {
  const [active, setActive] = useState("#hero");
  const clickLockRef = useRef<string | null>(null);
  const clickLockTimerRef = useRef<number | null>(null);

  const setActiveFromClick = (href: string) => {
    clickLockRef.current = href;
    setActive(href);

    if (clickLockTimerRef.current !== null) {
      window.clearTimeout(clickLockTimerRef.current);
    }
    clickLockTimerRef.current = window.setTimeout(() => {
      clickLockRef.current = null;
      clickLockTimerRef.current = null;
    }, 1400);
  };

  useEffect(() => {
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
        setActive(`#${bestId}`);
      }
    };

    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean);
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
    sections.forEach((s) => observer.observe(s!));

    return () => {
      observer.disconnect();
      if (clickLockTimerRef.current !== null) {
        window.clearTimeout(clickLockTimerRef.current);
      }
    };
  }, []);

  return (
    <nav aria-label="Sections" className="mobile-bottom-nav fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/90 backdrop-blur-xl lg:hidden">
      <div className="mobile-bottom-nav__inner flex items-center justify-around px-2 py-2">
        {links.map((link) => {
          const isActive = active === link.href;
          const Icon = link.icon;
          return (
            <a
              key={link.href}
              href={link.href}
              className={`flex min-h-11 min-w-11 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg px-3 py-1.5 transition-colors ${
                isActive ? "text-accent-cyan" : "text-muted"
              }`}
              aria-current={isActive ? "true" : undefined}
              onClick={(e) => {
                setActiveFromClick(link.href);
                handleHashLinkClick(e, link.href);
              }}
            >
              <Icon active={isActive} />
              <span className="font-mono text-[10px]">{link.label}</span>
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-dot"
                  className="h-1 w-1 rounded-full bg-accent-cyan"
                />
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" strokeLinejoin="round" />
      {active && <circle cx="12" cy="12" r="1" fill="currentColor" />}
    </svg>
  );
}

function AboutIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <circle cx="12" cy="8" r="4" />
      <path d="M6 21v-1a6 6 0 0112 0v1" strokeLinecap="round" />
      {active && <circle cx="12" cy="12" r="1" fill="currentColor" />}
    </svg>
  );
}

function ExpIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M4 6h16M4 12h16M4 18h10" strokeLinecap="round" />
      {active && <circle cx="12" cy="12" r="1" fill="currentColor" />}
    </svg>
  );
}

function WorkIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 014 0v2" strokeLinecap="round" />
      {active && <circle cx="12" cy="12" r="1" fill="currentColor" />}
    </svg>
  );
}

function ContactIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M21 5H3v14h18V5zM3 7l9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
      {active && <circle cx="12" cy="12" r="1" fill="currentColor" />}
    </svg>
  );
}
