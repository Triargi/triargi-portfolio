"use client";

import { motion } from "framer-motion";
import { LimeStroke } from "./LimeStroke";

type ArgiLogoProps = {
  size?: "sm" | "md" | "lg";
  animate?: boolean;
  className?: string;
};

const sizes = { sm: "text-3xl", md: "text-5xl", lg: "text-7xl" };

export function ArgiLogo({ size = "md", animate = false, className = "" }: ArgiLogoProps) {
  return (
    <div className={`relative inline-block ${className}`}>
      <motion.span
        className={`font-script block leading-none text-foreground ${sizes[size]}`}
        initial={animate ? { opacity: 0, y: 20 } : false}
        animate={animate ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        argi
      </motion.span>
      <LimeStroke
        d="M2 8 C30 2, 50 10, 118 4"
        viewBox="0 0 120 12"
        className="absolute -bottom-1 left-0 w-full"
        strokeWidth={5}
        delay={animate ? 0.4 : 0}
      />
    </div>
  );
}
