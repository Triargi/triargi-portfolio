"use client";

import { heroBrandMarquee } from "@/data/heroBrands";
import { BrandLogo } from "@/components/BrandLogo";

/** Must match pr on each segment for seamless loop */
const TRACK_CLASS =
  "flex w-max shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14 md:gap-[4.25rem] md:pr-[4.25rem] lg:gap-20 lg:pr-20";

/** 4 identical segments: fills wide viewports, loops at -25% */
const TRACK_COUNT = 4;

function MarqueeTrack({ trackIndex, ariaHidden }: { trackIndex: number; ariaHidden?: boolean }) {
  return (
    <div className={TRACK_CLASS} aria-hidden={ariaHidden}>
      {heroBrandMarquee.map((brand) => (
        <div
          key={`t${trackIndex}-${brand.id}`}
          className="flex h-8 shrink-0 items-center justify-center sm:h-9 md:h-10"
          title={brand.name}
        >
          <BrandLogo brand={brand} />
        </div>
      ))}
    </div>
  );
}

export function HeroBrandMarquee() {
  return (
    <div className="experience-rail" role="group" aria-label="Companies I have worked with">
      <div className="experience-rail__bridge" aria-hidden />
      <div className="experience-rail__strip">
        <div className="experience-rail__label">
          <p className="experience-rail__label-text">
            <span className="experience-rail__label-line">Experience</span>
            <span className="experience-rail__label-line experience-rail__label-line--accent">
              Across
            </span>
          </p>
        </div>

        <div className="experience-rail__marquee-viewport">
          <div className="experience-rail__fade-left" aria-hidden />
          <div className="experience-rail__fade-right" aria-hidden />

          <div className="experience-rail__marquee-static motion-reduce:flex">
            <div className="flex flex-wrap items-center justify-center gap-10 px-6 py-1 sm:gap-12 lg:gap-14">
              {heroBrandMarquee.map((brand) => (
                <BrandLogo key={brand.id} brand={brand} />
              ))}
            </div>
          </div>

          <div className="experience-rail__marquee-animated motion-reduce:hidden">
            <div className="hero-brand-marquee">
              {Array.from({ length: TRACK_COUNT }, (_, i) => (
                <MarqueeTrack key={i} trackIndex={i} ariaHidden={i > 0} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
