"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LoadingScreen } from "@/components/LoadingScreen";
import { CustomCursor } from "@/components/CustomCursor";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { CapabilityCards } from "@/components/CapabilityCards";
import { Timeline } from "@/components/Timeline";
import { CaseStudies } from "@/components/CaseStudies";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Awards } from "@/components/Awards";
import { Contact } from "@/components/Contact";
import { MobileNav } from "@/components/MobileNav";
import { EASE_CINEMATIC } from "@/lib/motion";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const reduced = useReducedMotion();

  return (
    <>
      <LoadingScreen onComplete={() => setLoaded(true)} />

      {loaded && (
        <>
          <CustomCursor />
          <Navigation />
          <motion.main
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 1.03, filter: "blur(12px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
          >
            <Hero />
            <CapabilityCards />
            <Timeline />
            <CaseStudies />
            <Projects />
            <Skills />
            <Awards />
            <Contact />
          </motion.main>
          <MobileNav />
        </>
      )}
    </>
  );
}
