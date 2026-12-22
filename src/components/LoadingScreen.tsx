"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import { MTLogo } from "@/components/brand/MTLogo";
import { BOOT_LOADER_DURATION, linearBootProgress } from "@/lib/boot-progress";

type LoadingScreenProps = {
  onComplete: () => void;
};

type BootPhase = "enter" | "running" | "ready" | "exit";

const STATUS_COPY = "Loading portfolio";

/**
 * Fixed slots spread across the viewport (not edge-only).
 * Each slot rotates through 2 words on a staggered timer.
 */
const AMBIENT_SLOTS = [
  { top: "11%", left: "22%", opacity: 0.2, words: ["GO-TO-MARKET", "SEGMENTATION"] as const },
  { top: "14%", left: "74%", opacity: 0.18, words: ["LAUNCHES", "OUTBOUND"] as const },
  { top: "22%", left: "48%", opacity: 0.17, words: ["SQL", "DASHBOARDING"] as const },
  { top: "28%", left: "32%", opacity: 0.16, words: ["GTM", "LIFECYCLE"] as const },
  { top: "30%", left: "62%", opacity: 0.19, words: ["AUTOMATION", "INSIGHTS"] as const },
  { top: "68%", left: "26%", opacity: 0.15, words: ["FORECASTING", "PRODUCT STRATEGY"] as const },
  { top: "72%", left: "52%", opacity: 0.18, words: ["SEGMENTATION", "GO-TO-MARKET"] as const },
  { top: "76%", left: "70%", opacity: 0.16, words: ["LIFECYCLE", "LAUNCHES"] as const },
  { top: "82%", left: "38%", opacity: 0.14, words: ["DASHBOARDING", "GTM"] as const },
  { top: "84%", left: "58%", opacity: 0.21, words: ["INSIGHTS", "FORECASTING"] as const },
] as const;

const AMBIENT_CYCLE_MS = 2600;
const AMBIENT_FADE_MS = 1.05;

function BootBackground({ reduced, exiting }: { reduced: boolean; exiting: boolean }) {
  return (
    <>
      <div className="boot-loader__base absolute inset-0" />
      <div className="boot-loader__grid absolute inset-0 opacity-[0.1]" />
      <motion.div
        className="boot-loader__glow absolute inset-0"
        animate={{ opacity: exiting ? 0.4 : 1 }}
        transition={{ duration: 0.65, ease: "linear" }}
      />
      <div className="boot-loader__noise noise-overlay absolute inset-0" />

      {!reduced && !exiting && (
        <motion.div
          className="boot-loader__scanline pointer-events-none absolute left-[-10%] h-px w-[120%] bg-gradient-to-r from-transparent via-accent-cyan/30 to-transparent"
          initial={{ top: "44%", opacity: 0 }}
          animate={{ top: ["44%", "56%"], opacity: [0, 0.55, 0] }}
          transition={{ duration: 1.8, ease: "linear" }}
        />
      )}
    </>
  );
}

function AmbientWordSlot({
  top,
  left,
  opacity,
  words,
  slotIndex,
  reduced,
  exiting,
}: {
  top: string;
  left: string;
  opacity: number;
  words: readonly [string, string];
  slotIndex: number;
  reduced: boolean;
  exiting: boolean;
}) {
  const [wordIndex, setWordIndex] = useState(0);
  const intervalRef = useRef<number | null>(null);
  const text = words[wordIndex];

  useEffect(() => {
    if (reduced || exiting) return;

    const stagger = slotIndex * 420;

    const startId = window.setTimeout(() => {
      intervalRef.current = window.setInterval(() => {
        setWordIndex((i) => (i + 1) % words.length);
      }, AMBIENT_CYCLE_MS);
    }, stagger);

    return () => {
      window.clearTimeout(startId);
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [reduced, exiting, slotIndex, words.length]);

  const style = {
    top,
    left,
    transform: "translate(-50%, -50%)",
  };

  if (reduced) {
    return (
      <span
        className="boot-loader__ambient pointer-events-none absolute whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.18em] sm:text-[10px]"
        style={{ ...style, opacity: exiting ? 0 : opacity * 0.85 }}
      >
        {text}
      </span>
    );
  }

  return (
    <span
      className="pointer-events-none absolute"
      style={style}
      aria-hidden
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={exiting ? `exit-${text}` : text}
          className="boot-loader__ambient absolute left-1/2 top-1/2 block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.18em] sm:text-[10px]"
          initial={{ opacity: 0, filter: "blur(10px)", y: 5 }}
          animate={
            exiting
              ? { opacity: 0, filter: "blur(8px)", y: 0 }
              : {
                  opacity,
                  filter: "blur(0px)",
                  y: [0, -5, 0, 4, 0],
                  x: [0, slotIndex % 2 === 0 ? 4 : -4, 0],
                }
          }
          exit={{ opacity: 0, filter: "blur(8px)", y: -3 }}
          transition={{
            opacity: { duration: exiting ? 0.65 : AMBIENT_FADE_MS, ease: "linear" },
            filter: { duration: exiting ? 0.65 : AMBIENT_FADE_MS, ease: "linear" },
            y: exiting
              ? { duration: 0.65, ease: "linear" }
              : { duration: 11 + slotIndex * 0.5, repeat: Infinity, ease: "easeInOut", delay: AMBIENT_FADE_MS },
            x: exiting
              ? { duration: 0.65, ease: "linear" }
              : { duration: 13 + slotIndex * 0.4, repeat: Infinity, ease: "easeInOut", delay: AMBIENT_FADE_MS + 0.2 },
          }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function AmbientWordField({
  reduced,
  exiting,
  mobile,
}: {
  reduced: boolean;
  exiting: boolean;
  mobile: boolean;
}) {
  const slots = mobile ? AMBIENT_SLOTS.filter((_, i) => i % 2 === 0) : AMBIENT_SLOTS;

  return (
    <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden>
      {slots.map((slot, i) => (
        <AmbientWordSlot
          key={`${slot.top}-${slot.left}`}
          {...slot}
          slotIndex={i}
          reduced={reduced}
          exiting={exiting}
        />
      ))}
    </div>
  );
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const reduced = useHydratedReducedMotion();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<BootPhase>("enter");
  const [visible, setVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const durationMs = useRef<number>(
    reduced ? BOOT_LOADER_DURATION.reduced : BOOT_LOADER_DURATION.default
  );
  const startRef = useRef(0);

  const exiting = phase === "exit";
  const logoPulse = phase === "ready" || phase === "exit";

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    setIsMobile(mobile);

    document.body.style.overflow = "hidden";
    setProgress(0);
    startRef.current = performance.now();

    if (reduced) {
      durationMs.current = BOOT_LOADER_DURATION.reduced;
    } else if (mobile) {
      durationMs.current = BOOT_LOADER_DURATION.mobile;
    } else {
      durationMs.current = BOOT_LOADER_DURATION.default;
    }

    if (document.readyState === "complete" && !reduced && !mobile) {
      durationMs.current = BOOT_LOADER_DURATION.loadedMin;
    }

    const runTimer = window.setTimeout(() => setPhase("running"), reduced ? 0 : 120);

    let frame = 0;
    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const t = Math.min(1, elapsed / durationMs.current);
      const value = linearBootProgress(t);

      setProgress(value);

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setPhase("ready");
        window.setTimeout(() => {
          setPhase("exit");
          window.setTimeout(
            () => setVisible(false),
            reduced || mobile
              ? BOOT_LOADER_DURATION.exitFadeMobile
              : BOOT_LOADER_DURATION.exitFade
          );
        }, reduced ? 0 : mobile ? BOOT_LOADER_DURATION.readyHoldMobile : BOOT_LOADER_DURATION.readyHold);
      }
    };

    frame = requestAnimationFrame(() => requestAnimationFrame(tick));

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(runTimer);
      document.body.style.overflow = "";
    };
  }, [reduced]);

  const displayPercent = Math.min(100, Math.round(progress));

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className="boot-loader fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, filter: "blur(18px)" }}
          transition={{
            duration: reduced ? 0.35 : BOOT_LOADER_DURATION.exitFade / 1000,
            ease: "linear",
          }}
        >
          <BootBackground reduced={!!reduced} exiting={exiting} />

          <AmbientWordField reduced={!!reduced} exiting={exiting} mobile={isMobile} />

          <motion.div
            className="relative z-10 flex w-full max-w-lg flex-col items-center px-6"
            animate={
              exiting && !reduced
                ? { opacity: 0, scale: 1.02, filter: "blur(10px)", y: -6 }
                : { opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }
            }
            transition={{ duration: 0.7, ease: "linear" }}
          >
            <div className="relative flex h-[15.5rem] w-full items-center justify-center sm:h-[19rem] md:h-[21rem]">
              <MTLogo
                size={isMobile ? 72 : 84}
                animate={reduced ? "none" : "draw"}
                drawTiming="boot"
                glow={logoPulse ? "pulse" : true}
                reducedMotion={!!reduced}
                className="sm:scale-105 md:scale-110"
              />
            </div>

            <div className="-mt-4 flex flex-col items-center text-center">
              <motion.h1
                className="font-heading text-[1.35rem] font-semibold tracking-[0.04em] text-[#F4F7FA] sm:text-2xl"
                initial={reduced ? false : { opacity: 0, y: 10, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.65,
                  delay: reduced ? 0 : 0.75,
                  ease: "linear",
                }}
              >
                Muhammad Triargi
              </motion.h1>

              <motion.p
                className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px]"
                initial={reduced ? false : { opacity: 0, y: 8, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.6,
                  delay: reduced ? 0.08 : 1.05,
                  ease: "linear",
                }}
              >
                <span className="text-accent-cyan/90">Growth Marketing</span>
                <span className="mx-2 text-muted/50">·</span>
                <span className="text-[#F4F7FA]/75">Go-To-Market</span>
                <span className="mx-2 text-muted/50">·</span>
                <span className="text-accent-lime/70">AI Automation</span>
              </motion.p>

              <motion.div
                className="mt-6 flex flex-col items-center gap-2"
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: reduced ? 0 : 0.2, ease: "linear" }}
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8D99A6]">
                  {phase === "ready" || phase === "exit" ? "System ready" : STATUS_COPY}
                </p>
                <div className="boot-loader__progress">
                  <div
                    className="boot-loader__progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="font-mono text-[9px] tabular-nums tracking-wider text-accent-cyan/70">
                  {displayPercent}%
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
