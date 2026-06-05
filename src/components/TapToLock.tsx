"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function TapToLock({ children }: { children: React.ReactNode }) {
  const [locked, setLocked] = useState(false);

  const toggle = useCallback(() => {
    setLocked((prev) => !prev);
  }, []);

  useEffect(() => {
    if (locked) {
      document.body.classList.add("scroll-locked");
    } else {
      document.body.classList.remove("scroll-locked");
    }
    return () => document.body.classList.remove("scroll-locked");
  }, [locked]);

  return (
    <div className="relative">
      {children}

      <AnimatePresence>
        {!locked && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={toggle}
            className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 rounded-full border border-accent/40 bg-background/60 px-6 py-2 text-xs uppercase tracking-[0.3em] text-accent backdrop-blur-md transition-all hover:bg-accent hover:text-background"
          >
            tap to lock
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {locked && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggle}
            className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full border border-foreground/20 bg-background/80 px-6 py-2 text-xs uppercase tracking-[0.3em] text-foreground backdrop-blur-md"
          >
            back to scroll
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
