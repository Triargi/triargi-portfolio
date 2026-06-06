"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { LimeStroke } from "./LimeStroke";

type ArgiPreloaderProps = {
  onComplete: () => void;
};

export function ArgiPreloader({ onComplete }: ArgiPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: 100,
      duration: 2.4,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(obj.val)),
      onComplete: () => {
        setTimeout(() => setExiting(true), 300);
      },
    });
    return () => {
      tween.kill();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!exiting && (
        <motion.div
          ref={containerRef}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="absolute inset-0 topo-bg opacity-40" />

          <motion.div
            className="relative z-10 flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              className="font-script text-8xl md:text-9xl text-foreground"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              argi
            </motion.span>

            <LimeStroke
              d="M4 10 C50 2, 100 14, 196 6"
              viewBox="0 0 200 16"
              className="mt-2 w-48 md:w-64"
              strokeWidth={6}
              delay={0.5}
            />

            <motion.p
              className="mt-8 font-mono text-xs uppercase tracking-[0.5em] text-muted"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              Muhammad Triargi
            </motion.p>
          </motion.div>

          <div className="absolute bottom-16 left-1/2 w-48 -translate-x-1/2">
            <div className="h-px w-full overflow-hidden bg-border">
              <motion.div
                className="h-full bg-accent origin-left"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
            <p className="mt-3 text-center font-mono text-xs text-muted">{progress}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
