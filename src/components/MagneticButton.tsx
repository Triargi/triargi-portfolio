"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { handleHashLinkClick } from "@/lib/scroll-nav";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  external?: boolean;
  fullWidth?: boolean;
};

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  external,
  fullWidth,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 350, damping: 28 });
  const springY = useSpring(y, { stiffness: 350, damping: 28 });

  const handleMove = (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (reduced || !isDesktop || variant === "ghost") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.22);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.22);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const widthClass = fullWidth
    ? "flex w-full sm:inline-flex sm:w-auto"
    : "inline-flex";

  const base = `cta-btn relative ${widthClass} cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background`;

  const variants = {
    primary: "cta-btn--primary px-6 py-3.5 text-background",
    outline: "cta-btn--outline px-6 py-3.5 text-foreground",
    ghost: "cta-btn--ghost group/ghost px-4 py-3.5 text-muted",
  };

  const hoverMotion =
    variant === "primary"
      ? { y: -3, scale: 1.02 }
      : variant === "outline"
        ? { y: -2, scale: 1.01 }
        : undefined;

  const motionProps = {
    ref,
    "data-magnetic": true,
    "data-cursor": "button" as const,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    style:
      isDesktop && !reduced && variant !== "ghost"
        ? { x: springX, y: springY }
        : undefined,
    className: `${base} ${variants[variant]} ${className}`,
    whileHover: reduced || !isDesktop ? undefined : hoverMotion,
    whileTap: variant === "ghost" ? undefined : { scale: 0.97 },
    transition: { type: "spring" as const, stiffness: 450, damping: 28 },
  };

  const isHash = href?.startsWith("#");
  const isExternal =
    Boolean(external) || href?.startsWith("http") || href?.startsWith("mailto");

  if (href) {
    if (isExternal) {
      return (
        <motion.a
          {...motionProps}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <motion.a
        {...motionProps}
        href={href}
        onClick={(e) => {
          if (isHash) {
            handleHashLinkClick(e, href);
          }
          onClick?.();
        }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...motionProps} type="button" onClick={onClick}>
      {children}
    </motion.button>
  );
}
