import Image from "next/image";
import type { HeroBrand } from "@/data/heroBrands";

type BrandLogoProps = {
  brand: HeroBrand;
  className?: string;
};

export function BrandLogo({ brand, className = "" }: BrandLogoProps) {
  return (
    <Image
      src={brand.logo}
      alt={brand.name}
      width={brand.maxWidth}
      height={brand.height}
      unoptimized
      className={`brand-logo brand-logo--rail w-auto object-contain object-center ${
        brand.monoFilter ? "brand-logo--mono-filter" : ""
      } ${className}`}
      style={{
        height: brand.height,
        maxWidth: brand.maxWidth,
        width: "auto",
      }}
    />
  );
}
