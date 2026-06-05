"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { galleryItems } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export function HorizontalScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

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
    <section ref={sectionRef} className="horizontal-scroll-section relative h-screen">
      <div className="absolute top-8 left-8 z-10">
        <p className="font-display text-xs uppercase tracking-[0.4em] text-muted">Gallery</p>
        <h2 className="font-display mt-2 text-4xl font-bold md:text-6xl">
          Selected <span className="text-accent">Work</span>
        </h2>
      </div>

      <div ref={trackRef} className="horizontal-scroll-track h-full items-center gap-6 pl-8 pt-32 pr-8">
        {galleryItems.map((item, i) => (
          <div
            key={item.id}
            className="group relative h-[60vh] w-[70vw] max-w-md flex-shrink-0 overflow-hidden rounded-2xl md:w-[400px]"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="400px"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
              <p className="font-display mt-1 text-xl font-bold">{item.title}</p>
              <p className="text-sm text-muted">{item.year}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
