"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface SplitSectionProps {
  titleTop: string;
  titleBottom: string;
  description: string;
  href: string;
  image: string;
  linkText: string;
  reversed?: boolean;
  dark?: boolean;
}

export function SplitSection({
  titleTop,
  titleBottom,
  description,
  href,
  image,
  linkText,
  reversed = false,
  dark = false,
}: SplitSectionProps) {
  return (
    <section className={`relative min-h-[70vh] overflow-hidden ${dark ? "section-dark topo-bg-dark" : "section-light topo-bg"}`}>
      <div className={`flex min-h-[70vh] flex-col ${reversed ? "md:flex-row-reverse" : "md:flex-row"}`}>
        <motion.div
          initial={{ opacity: 0, x: reversed ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-1 flex-col justify-center px-6 py-20 md:px-16"
        >
          <h2>
            <span className={`font-display block text-6xl tracking-wider md:text-8xl ${dark ? "text-white/30" : "text-[#0a0a0a]/20"}`}>
              {titleTop}
            </span>
            <span className="font-serif-display block text-5xl italic text-accent md:text-7xl">{titleBottom}</span>
          </h2>
          <p className="mt-6 max-w-md text-muted">{description}</p>
          <Link href={href} className="mt-8 font-display text-sm tracking-[0.3em] text-accent transition-colors hover:opacity-70">
            {linkText.toUpperCase()} →
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative min-h-[45vh] flex-1"
        >
          <Image src={image} alt={titleBottom} fill className="object-cover" unoptimized />
        </motion.div>
      </div>
    </section>
  );
}
