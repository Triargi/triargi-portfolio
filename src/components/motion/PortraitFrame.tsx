"use client";

import Image from "next/image";
import { motion, useReducedMotion, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import type { StaticImageData } from "next/image";
import { useIsDesktop } from "@/hooks/useIsDesktop";

type PortraitFrameProps = {
  src: StaticImageData;
  alt: string;
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
};

/** Display width caps: Next/Image serves optimized sizes below native resolution */
const DESKTOP_MAX_W = 580;
const MOBILE_MAX_W = 300;
const PORTRAIT_QUALITY = 82;

export function PortraitFrame({ src, alt, mouseX, mouseY }: PortraitFrameProps) {
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const maxW = isDesktop ? DESKTOP_MAX_W : MOBILE_MAX_W;

  const fallbackX = useMotionValue(0);
  const fallbackY = useMotionValue(0);
  const sourceX = mouseX ?? fallbackX;
  const sourceY = mouseY ?? fallbackY;
  const parallaxX = useTransform(sourceX, [-1, 1], [-3, 3]);
  const parallaxY = useTransform(sourceY, [-1, 1], [-2, 2]);

  const displayW = maxW;
  const displayH = Math.round((src.height / src.width) * displayW);

  return (
    <div className="hero-portrait-root relative flex w-full justify-center overflow-hidden lg:overflow-visible">
      <div className="relative w-full overflow-visible">
        {/* Atmospheric layers: kept below hair zone */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden lg:overflow-visible" aria-hidden>
          <div
            className="absolute left-1/2 top-[48%] hidden h-[min(90vw,720px)] w-[min(90vw,720px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.07] sm:block"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,194,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(0,194,255,0.35) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              WebkitMaskImage:
                "radial-gradient(ellipse 55% 50% at 50% 55%, #000 0%, rgba(0,0,0,0.4) 55%, transparent 78%)",
              maskImage:
                "radial-gradient(ellipse 55% 50% at 50% 55%, #000 0%, rgba(0,0,0,0.4) 55%, transparent 78%)",
            }}
          />

          <div
            className="absolute left-1/2 top-[52%] h-[min(100%,420px)] w-[min(100%,420px)] -translate-x-1/2 -translate-y-1/2 lg:h-[min(110vw,820px)] lg:w-[min(110vw,820px)]"
            style={{
              background:
                "radial-gradient(ellipse 42% 38% at 50% 58%, rgba(0,194,255,0.12) 0%, rgba(0,194,255,0.04) 38%, transparent 68%)",
            }}
          />

          <div
            className="absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 max-lg:hidden"
            style={{
              width: "min(100vw, 760px)",
              height: "min(100vw, 760px)",
              background:
                "radial-gradient(ellipse 48% 44% at 50% 60%, transparent 55%, rgba(5,7,10,0.15) 100%)",
            }}
          />
        </div>

        {/* Portrait: native resolution, no top clipping */}
        <div className="relative z-[2] flex justify-center overflow-visible">
          <motion.div
            className="relative overflow-visible max-lg:translate-x-0 max-lg:translate-y-0 lg:-translate-x-[4%] lg:-translate-y-[3.5%]"
            style={{
              maxWidth: maxW,
              width: "100%",
              x: isDesktop && !reduced ? parallaxX : 0,
              y: isDesktop && !reduced ? parallaxY : 0,
            }}
          >
            <motion.div
              animate={reduced || !isDesktop ? {} : { y: [0, -4, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Cyan rim glow: behind face/shoulders, not hair crown */}
              <div
                className="pointer-events-none absolute left-[48%] top-[46%] z-0 size-44 -translate-x-1/2 -translate-y-1/2 rounded-full sm:size-48"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,194,255,0.22) 0%, rgba(0,194,255,0.08) 42%, transparent 72%)",
                }}
                aria-hidden
              />

              {/* Bottom-only fade mask: top/hair stays 100% opaque */}
              <div
                className="hero-portrait-frame relative z-[1] w-full bg-transparent"
                style={{
                  maxWidth: displayW,
                  aspectRatio: `${src.width} / ${src.height}`,
                  WebkitMaskImage:
                    "linear-gradient(to bottom, #000 0%, #000 76%, rgba(0,0,0,0.75) 88%, rgba(0,0,0,0.25) 96%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to bottom, #000 0%, #000 76%, rgba(0,0,0,0.75) 88%, rgba(0,0,0,0.25) 96%, transparent 100%)",
                }}
              >
                <Image
                  src={src}
                  alt={alt}
                  width={displayW}
                  height={displayH}
                  priority
                  quality={PORTRAIT_QUALITY}
                  className="hero-portrait-image h-full w-full bg-transparent object-contain object-top"
                  sizes={`(max-width: 1024px) ${MOBILE_MAX_W}px, ${DESKTOP_MAX_W}px`}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
