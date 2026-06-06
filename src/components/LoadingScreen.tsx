"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { loadingKeywords } from "@/data/resumeData";
import { EASE_CINEMATIC } from "@/lib/motion";

type LoadingScreenProps = {
  onComplete: () => void;
};

function MTLogo({ reduced }: { reduced: boolean }) {
  return (
    <div className="relative">
      <motion.div
        className="absolute inset-0 blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.6, 0.3] }}
        transition={{ duration: 2, delay: 0.8, ease: "easeInOut" }}
        style={{ background: "radial-gradient(circle, rgba(0,194,255,0.4) 0%, transparent 70%)" }}
      />
      <svg viewBox="0 0 120 80" className="relative h-20 w-32 md:h-24 md:w-40" fill="none">
        <motion.path
          d="M10 65 V15 h12 l22 38 22-38 h12 v50 h-10 V35 L56 65 h-8 L20 35 v30 H10 z"
          stroke="#00C2FF"
          strokeWidth="2"
          fill="transparent"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: reduced ? 0 : 1.4, ease: EASE_CINEMATIC }}
        />
      </svg>
    </div>
  );
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exiting">("loading");
  const reduced = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const duration = reduced ? 300 : 3000;
    const start = performance.now();
    let frame: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const raw = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - raw, 3);
      setProgress(Math.round(eased * 100));
      if (raw < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setPhase("exiting"), reduced ? 0 : 350);
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = "";
    };
  }, [reduced]);

  const nameChars = "Muhammad Triargi".split("");

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {phase === "loading" && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background noise-overlay"
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: "blur(16px)",
          }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
        >
          {!reduced && (
            <motion.div
              className="pointer-events-none absolute left-0 h-px w-full bg-gradient-to-r from-transparent via-accent-cyan/30 to-transparent"
              animate={{ top: ["-2%", "102%"] }}
              transition={{ duration: 2.8, ease: "linear" }}
            />
          )}

          <div className="absolute inset-0 opacity-20">
            <div className="grid-bg absolute inset-[-20%] h-[140%] w-[140%]" />
          </div>

          <motion.div
            className="relative z-10 flex flex-col items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
          >
            <MTLogo reduced={!!reduced} />

            <div className="mt-5 flex font-heading text-lg tracking-[0.25em] text-foreground md:text-xl">
              {reduced ? (
                <span>Muhammad Triargi</span>
              ) : (
                nameChars.map((char, i) => (
                  <motion.span
                    key={`${char}-${i}`}
                    initial={{ opacity: 0, filter: "blur(8px)", y: 6 }}
                    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                    transition={{
                      delay: 0.9 + i * 0.04,
                      duration: 0.35,
                      ease: EASE_CINEMATIC,
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))
              )}
            </div>

            <motion.p
              className="mt-2 font-mono text-xs uppercase tracking-[0.4em] text-accent-cyan"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.5, ease: EASE_CINEMATIC }}
            >
              Growth & Product Strategist
            </motion.p>
          </motion.div>

          {!reduced &&
            loadingKeywords.map((kw, i) => (
              <motion.span
                key={kw}
                className="pointer-events-none absolute font-mono text-[10px] uppercase tracking-wider text-muted/50"
                style={{
                  top: `${18 + (i % 3) * 28}%`,
                  left: `${8 + (i * 14) % 75}%`,
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: [0, 0.7, 0], scale: [0.9, 1, 0.95] }}
                transition={{
                  duration: 1.8,
                  delay: 1.2 + i * 0.2,
                  ease: "easeInOut",
                }}
              >
                {kw}
              </motion.span>
            ))}

          <div className="absolute bottom-16 left-1/2 w-56 -translate-x-1/2 md:w-64">
            <motion.p
              className="mb-3 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Initializing growth system...
            </motion.p>
            <div className="h-px w-full overflow-hidden rounded-full bg-border">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan"
                style={{ width: `${progress}%`, boxShadow: "0 0 12px rgba(0,194,255,0.5)" }}
                transition={{ ease: "linear" }}
              />
            </div>
            <p className="mt-2 text-center font-mono text-xs tabular-nums text-accent-cyan">
              {progress}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
