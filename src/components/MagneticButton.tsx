"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import Link from "next/link";
import { useIsDesktop } from "@/hooks/useIsDesktop";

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
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 350, damping: 28 });
  const springY = useSpring(y, { stiffness: 350, damping: 28 });

  const handleMove = (e: MouseEvent) => {
    if (reduced || !isDesktop) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.25);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.25);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base = `relative inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-medium transition-colors duration-300 ${fullWidth ? "w-full" : ""}`;
  const variants = {
    primary:
      "bg-accent-blue text-background hover:bg-accent-cyan hover:shadow-[0_0_32px_rgba(0,194,255,0.3)]",
    outline:
      "border border-border bg-glass text-foreground hover:border-accent-blue/50 hover:text-accent-cyan",
    ghost: "text-muted hover:text-accent-cyan",
  };

  const inner = (
    <motion.div
      ref={ref}
      data-magnetic
      data-cursor="button"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={isDesktop && !reduced ? { x: springX, y: springY } : undefined}
      className={`${base} ${variants[variant]} ${className}`}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 450, damping: 28 }}
    >
      {children}
    </motion.div>
  );

  if (href) {
    if (external || href.startsWith("http") || href.startsWith("mailto")) {
      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={fullWidth ? "block w-full" : ""}
        >
          {inner}
        </a>
      );
    }
    return <Link href={href}>{inner}</Link>;
  }

  return (
    <button type="button" onClick={onClick} className="border-0 bg-transparent p-0">
      {inner}
    </button>
  );
}
