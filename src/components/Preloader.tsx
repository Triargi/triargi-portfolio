"use client";

import { useEffect, useState, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { brand } from "@/data/content";

const WebGLSphere = dynamic(() => import("./WebGLSphere").then((m) => m.WebGLSphere), {
  ssr: false,
  loading: () => <div className="h-32 w-32 animate-pulse rounded-full bg-accent/20" />,
});

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 2800;

    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      setProgress(Math.floor(p * 100));
      if (p < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 600);
        }, 300);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          <Suspense fallback={null}>
            <div className="mb-8 h-40 w-40">
              <WebGLSphere />
            </div>
          </Suspense>

          <p className="font-display text-sm uppercase tracking-[0.4em] text-muted">
            Load {brand.shortName}
          </p>

          <div className="mt-6 h-px w-48 overflow-hidden bg-border">
            <motion.div
              className="h-full bg-accent"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 font-mono text-xs text-accent">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
