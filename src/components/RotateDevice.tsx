"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "@/contexts/LanguageContext";

export function RotateDevice() {
  const [show, setShow] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const check = () => {
      const isMobile = window.innerWidth < 768;
      const isLandscape = window.innerWidth > window.innerHeight;
      setShow(isMobile && isLandscape);
    };
    check();
    window.addEventListener("resize", check);
    window.addEventListener("orientationchange", check);
    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("orientationchange", check);
    };
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background px-8 text-center">
      <div className="mb-6 h-16 w-16 animate-spin-slow rounded-2xl border-2 border-accent">
        <div className="flex h-full items-center justify-center text-2xl">↻</div>
      </div>
      <p className="font-display text-xl font-bold uppercase tracking-wider">{t.rotate.line1}</p>
      <p className="mt-2 text-muted">{t.rotate.line2}</p>
    </div>
  );
}
