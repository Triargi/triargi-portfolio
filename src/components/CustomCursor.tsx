"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { springCursor } from "@/lib/motion";

type CursorState = "default" | "hover" | "card" | "button";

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
      document.body.classList.toggle("custom-cursor", mq.matches && !reduced);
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
        target.closest("[data-cursor='card']") ??
        target.closest("[data-cursor='button']") ??
        target.closest("[data-magnetic]") ??
        target.closest("a, button");

      if (!el) {
        setState("default");
        setLabel("");
        return;
      }

      const cursorType = el.getAttribute("data-cursor");
      const cursorLabel = el.getAttribute("data-cursor-label");

      if (cursorLabel) {
        setState("card");
        setLabel(cursorLabel);
      } else if (cursorType === "button" || el.hasAttribute("data-magnetic")) {
        setState("button");
        setLabel("");
      } else if (cursorType === "card") {
        setState("card");
        setLabel("");
      } else {
        setState("hover");
        setLabel("");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    document.body.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.body.removeEventListener("mouseleave", onLeave);
      document.body.classList.remove("custom-cursor");
      mq.removeEventListener("change", updateDesktop);
    };
  }, [x, y, reduced]);

  if (!isDesktop || reduced) return null;

  const sizes = {
    default: 12,
    hover: 28,
    card: label ? 56 : 36,
    button: 40,
  };
  const size = sizes[state];

  return (
    <>
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998]"
        style={{ x: springX, y: springY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border backdrop-blur-sm"
          animate={{
            width: size,
            height: label ? 28 : size,
            borderColor:
              state === "card"
                ? "rgba(182,255,59,0.6)"
                : state === "button"
                  ? "rgba(0,194,255,0.8)"
                  : "rgba(0,194,255,0.5)",
            backgroundColor:
              state === "default" ? "rgba(0,194,255,0.15)" : "rgba(5,7,10,0.75)",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          style={{ padding: label ? "0 12px" : 0 }}
        >
          <AnimatePresence mode="wait">
            {label && (
              <motion.span
                key={label}
                className="font-mono text-[9px] uppercase tracking-wider text-accent-lime whitespace-nowrap"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9997]"
        style={{ x: springX, y: springY }}
        animate={{ opacity: visible ? 0.1 : 0 }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-blue blur-3xl"
          animate={{
            width: state === "default" ? 80 : 120,
            height: state === "default" ? 80 : 120,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      </motion.div>
    </>
  );
}
