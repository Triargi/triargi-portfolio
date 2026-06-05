"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxRevealProps {
  image: string;
  location: string;
  size?: "large" | "medium" | "small";
  index: number;
}

const sizeClasses = {
  large: "col-span-2 row-span-2 min-h-[400px]",
  medium: "col-span-1 row-span-1 min-h-[280px]",
  small: "col-span-1 row-span-1 min-h-[200px]",
};

export function ParallaxReveal({ image, location, size = "medium", index }: ParallaxRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const img = imgRef.current;
    if (!el || !img) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        delay: index * 0.1,
      });

      gsap.to(img, {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [index]);

  return (
    <div ref={ref} className={`relative overflow-hidden rounded-2xl ${sizeClasses[size]}`}>
      <div ref={imgRef} className="absolute inset-0 scale-110">
        <Image src={image} alt={location} fill className="object-cover" unoptimized />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
      <p className="absolute bottom-4 left-4 font-display text-sm font-medium uppercase tracking-wider">
        {location}
      </p>
    </div>
  );
}
