"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { galleryItems } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export function HorizontalScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const scrollWidth = track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-dark topo-bg-dark horizontal-scroll-section relative h-screen">
      <div className="absolute top-8 left-6 z-10 md:left-10">
        <h2 className="font-display text-5xl tracking-wider text-white md:text-7xl">
          {t.home.galleryTitle.toUpperCase()}
        </h2>
        <p className="font-serif-display mt-1 text-4xl italic text-accent md:text-5xl">
          {t.home.galleryHighlight}
        </p>
      </div>

      <div ref={trackRef} className="horizontal-scroll-track h-full items-center gap-5 pr-8 pl-8 pt-36">
        {galleryItems.map((item) => (
          <div
            key={item.id}
            className="group relative h-[58vh] w-[65vw] max-w-sm flex-shrink-0 overflow-hidden rounded-2xl border border-border-dark md:w-[380px]"
          >
            <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="380px" unoptimized />
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5">
              <p className="font-mono text-xs text-accent">{item.tag}</p>
              <p className="font-display mt-1 text-xl tracking-wide text-white">{item.title}</p>
              <p className="text-sm text-muted">{item.year}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
