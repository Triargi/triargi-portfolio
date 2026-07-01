import tokopediaLogo from "@/assets/brands/tokopedia.svg";
import shopeeLogo from "@/assets/brands/shopee.svg";
import tentangAnakLogo from "@/assets/brands/tentang-anak.png";
import janjiJiwaLogo from "@/assets/brands/janji-jiwa.png";
import tiktokLogo from "@/assets/brands/tiktok.svg";

export type HeroBrand = {
  id: string;
  name: string;
  logo: string;
  /** Optical display height (px), tuned per logo, not uniform */
  height: number;
  maxWidth: number;
  monoFilter?: boolean;
  /** Optical nudge (px), trims excess asset whitespace */
  marginLeft?: number;
  marginRight?: number;
};

/** Marquee sequence: per-logo optical sizing for visual balance */
export const heroBrandMarquee: HeroBrand[] = [
  { id: "tokopedia", name: "Tokopedia", logo: tokopediaLogo, height: 20, maxWidth: 116 },
  { id: "shopee", name: "Shopee", logo: shopeeLogo, height: 26, maxWidth: 118 },
  {
    id: "tentang-anak",
    name: "Tentang Anak",
    logo: tentangAnakLogo,
    height: 23,
    maxWidth: 110,
  },
  { id: "janji-jiwa", name: "Janji Jiwa", logo: janjiJiwaLogo, height: 32, maxWidth: 64 },
  {
    id: "tiktok",
    name: "TikTok",
    logo: tiktokLogo,
    height: 22,
    maxWidth: 100,
    monoFilter: true,
  },
];

export const heroBrandByName = {
  ...Object.fromEntries(heroBrandMarquee.map((brand) => [brand.name, brand])),
  "TikTok by Tokopedia": heroBrandMarquee.find((b) => b.id === "tiktok")!,
} as Record<string, HeroBrand>;

/** Optical logo scale for experience card meta column */
export const experienceMetaBrandSizes: Record<
  string,
  { width: number; maxHeight: number; opacity?: number }
> = {
  "Tentang Anak": { width: 100, maxHeight: 32, opacity: 0.08 },
  "Janji Jiwa": { width: 60, maxHeight: 36, opacity: 0.08 },
  TikTok: { width: 124, maxHeight: 30, opacity: 0.09 },
  "TikTok by Tokopedia": { width: 124, maxHeight: 30, opacity: 0.09 },
  Tokopedia: { width: 128, maxHeight: 26, opacity: 0.08 },
  Shopee: { width: 128, maxHeight: 34, opacity: 0.09 },
};
