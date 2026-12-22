"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { springCursor } from "@/lib/motion";

type CursorState = "default" | "nav" | "button" | "card" | "card-subtle";

const CURSOR = {
  default: { ring: 26, ringOpacity: 0.38, glow: 72, glowOpacity: 0.09 },
  nav: { ring: 0, ringOpacity: 0, glow: 0, glowOpacity: 0 },
  button: { ring: 16, ringOpacity: 0.28, glow: 36, glowOpacity: 0.05 },
  card: { ring: 34, ringOpacity: 0.45, glow: 100, glowOpacity: 0.12 },
  "card-subtle": { ring: 0, ringOpacity: 0, glow: 88, glowOpacity: 0.035 },
} as const;

function resolveCursorState(el: Element): { state: CursorState; label: string } {
  const cursorType = el.getAttribute("data-cursor");
  const cursorLabel = el.getAttribute("data-cursor-label") ?? "";

  if (cursorLabel) return { state: "card", label: cursorLabel };

  if (cursorType === "nav" || el.classList.contains("nav-link")) {
    return { state: "nav", label: "" };
  }

  if (cursorType === "button" || el.hasAttribute("data-magnetic")) {
    return { state: "button", label: "" };
  }

  if (cursorType === "card") return { state: "card", label: "" };

  if (cursorType === "card-subtle") return { state: "card-subtle", label: "" };

  if (el.matches("a, button")) return { state: "button", label: "" };

  return { state: "default", label: "" };
}

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<CursorState>("default");
  const [label, setLabel] = useState("");
  const [isDesktop, setIsDesktop] = useState(false);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, springCursor);
  const springY = useSpring(y, springCursor);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 769px) and (pointer: fine)");
    const updateDesktop = () => {
      setIsDesktop(mq.matches);
    };
    updateDesktop();
    mq.addEventListener("change", updateDesktop);

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement;
      const el =
        target.closest("[data-cursor-label]") ??
        target.closest("[data-cursor]") ??
        target.closest("[data-magnetic]") ??
        target.closest("a, button");

      if (!el) {
        setState("default");
        setLabel("");
        return;
      }

      const resolved = resolveCursorState(el);
      setState(resolved.state);
      setLabel(resolved.label);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    document.body.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.body.removeEventListener("mouseleave", onLeave);
      mq.removeEventListener("change", updateDesktop);
    };
  }, [x, y]);

  if (!isDesktop || reduced) return null;

  const cfg = CURSOR[state];
  const showRing = cfg.ring > 0 && !label;
  const showGlow = cfg.glow > 0;

  return (
    <>
      {showGlow && (
        <motion.div
          className="pointer-events-none fixed top-0 left-0 z-[9997]"
          style={{ x: springX, y: springY }}
          animate={{ opacity: visible ? cfg.glowOpacity : 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className={`-translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-cyan ${
              state === "card-subtle" ? "blur-3xl" : "blur-2xl"
            }`}
            animate={{ width: cfg.glow, height: cfg.glow }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          />
        </motion.div>
      )}

      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998]"
        style={{ x: springX, y: springY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      >
        {showRing && (
          <motion.div
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border bg-transparent"
            animate={{
              width: cfg.ring,
              height: cfg.ring,
              borderColor: `rgba(0, 194, 255, ${cfg.ringOpacity})`,
            }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
          />
        )}

        <AnimatePresence mode="wait">
          {label && (
            <motion.div
              key={label}
              className="absolute left-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-accent-lime/40 bg-background/90 px-2.5 py-1 backdrop-blur-sm"
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -4 }}
              transition={{ duration: 0.15 }}
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent-lime">
                {label}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
