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
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-accent px-8 text-center">
      <div className="mb-6 h-16 w-16 animate-spin-slow rounded-2xl border-2 border-[#0a0a0a]">
        <div className="flex h-full items-center justify-center text-2xl text-[#0a0a0a]">↻</div>
      </div>
      <p className="font-display text-xl font-bold tracking-wider text-[#0a0a0a]">{t.rotate.line1}</p>
      <p className="mt-2 text-[#0a0a0a]/70">{t.rotate.line2}</p>
    </div>
  );
}
