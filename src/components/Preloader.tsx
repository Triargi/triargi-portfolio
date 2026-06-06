"use client";

import { useEffect, useState, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";

const WebGLSphere = dynamic(() => import("./WebGLSphere").then((m) => m.WebGLSphere), {
  ssr: false,
  loading: () => <div className="font-display text-6xl font-bold text-[#0a0a0a]">MT</div>,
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
          setTimeout(onComplete, 500);
        }, 200);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-accent"
        >
          <Suspense fallback={<div className="font-display text-7xl font-bold text-[#0a0a0a]">MT</div>}>
            <div className="h-48 w-48">
              <WebGLSphere variant="loader" />
            </div>
          </Suspense>

          <p className="absolute bottom-12 font-display text-sm font-bold tracking-[0.5em] text-[#0a0a0a]">
            LOAD TRIARGI
          </p>

          <p className="absolute bottom-6 font-mono text-xs text-[#0a0a0a]/60">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
