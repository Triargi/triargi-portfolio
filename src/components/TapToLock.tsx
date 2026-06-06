"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "@/contexts/LanguageContext";

export function TapToLock({ children }: { children: React.ReactNode }) {
  const [locked, setLocked] = useState(false);
  const { t } = useTranslation();

  const toggle = useCallback(() => setLocked((prev) => !prev), []);

  useEffect(() => {
    document.body.classList.toggle("scroll-locked", locked);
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
            className="absolute bottom-24 left-1/2 z-20 -translate-x-1/2 rounded-full bg-accent px-6 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#0a0a0a]"
          >
            {t.tapLock}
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
            className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full border border-border bg-cream px-6 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#0a0a0a]"
          >
            {t.tapUnlock}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
