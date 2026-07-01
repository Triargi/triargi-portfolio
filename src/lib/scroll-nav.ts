import type { MouseEvent } from "react";
import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

const NAV_SCROLL_OFFSET = -88;

export function setLenisInstance(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenisInstance() {
  return lenisInstance;
}

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToSection(id: string, offset = NAV_SCROLL_OFFSET) {
  const section = document.getElementById(id);
  if (!section) return;

  const reduced = prefersReducedMotion();
  const lenis = lenisInstance;

  if (lenis) {
    lenis.scrollTo(section, {
      offset,
      duration: reduced ? 0 : 1.1,
      immediate: reduced,
    });
  } else {
    const top = section.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  }

  window.history.pushState(null, "", `#${id}`);
}

export function scrollToTop() {
  const reduced = prefersReducedMotion();
  const lenis = lenisInstance;

  if (lenis) {
    lenis.scrollTo(0, { duration: reduced ? 0 : 1.1, immediate: reduced });
  } else {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }

  const path = window.location.pathname + window.location.search;
  window.history.pushState(null, "", path);
}

export function handleHashLinkClick(
  e: MouseEvent<HTMLAnchorElement>,
  href: string,
  onNavigate?: () => void
) {
  if (!href.startsWith("#")) return;

  e.preventDefault();
  const id = href.slice(1);
  if (!id) {
    scrollToTop();
  } else {
    scrollToSection(id);
  }
  onNavigate?.();
}
