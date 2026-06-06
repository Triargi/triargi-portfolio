"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { StaticImageData } from "next/image";
import { EASE_CINEMATIC } from "@/lib/motion";

type PortraitFrameProps = {
  src: StaticImageData;
  alt: string;
};

export function PortraitFrame({ src, alt }: PortraitFrameProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="relative w-full max-w-md"
      initial={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1, delay: 0.3, ease: EASE_CINEMATIC }}
    >
      {/* Breathing outer glow */}
      <motion.div
        className="absolute -inset-4 rounded-[2rem] bg-accent-blue/20 blur-2xl"
        animate={
          reduced
            ? { opacity: 0.4 }
            : { opacity: [0.25, 0.5, 0.25], scale: [0.98, 1.02, 0.98] }
        }
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Rotating border ring */}
      <div className="animated-border cyan-glow overflow-hidden rounded-3xl">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(1.5rem-2px)] bg-soft-bg">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover object-top"
            priority
            sizes="(max-width: 768px) 100vw, 400px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />

          {/* Inner edge glow */}
          <motion.div
            className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_60px_rgba(0,194,255,0.15)]"
            animate={reduced ? {} : { opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
