"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navigation } from "@/components/Navigation";

const CustomCursor = dynamic(
  () => import("@/components/CustomCursor").then((m) => ({ default: m.CustomCursor })),
  { ssr: false }
);
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Hero } from "@/components/Hero";
import {
  Awards,
  CapabilityCards,
  CaseStudies,
  Contact,
  Projects,
  Skills,
  Timeline,
} from "@/components/home/HomeBelowFold";
import { MobileNav } from "@/components/MobileNav";
import { EASE_CINEMATIC } from "@/lib/motion";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const reduced = useHydratedReducedMotion();

  return (
    <>
      <LoadingScreen onComplete={() => setLoaded(true)} />

      {loaded && (
        <>
          <CustomCursor />
          <ScrollProgress />
          <Navigation fromLoader />
          <motion.main
            className="site-main"
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.05, ease: EASE_CINEMATIC }}
          >
            <Hero fromLoader />
            <div className="below-fold-section">
              <CapabilityCards />
              <Timeline />
              <CaseStudies />
              <Projects />
              <Skills />
              <Awards />
              <Contact />
            </div>
          </motion.main>
          <MobileNav />
        </>
      )}
    </>
  );
}
