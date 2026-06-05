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
  reversed?: boolean;
}

export function SplitSection({
  titleTop,
  titleBottom,
  description,
  href,
  image,
  reversed = false,
}: SplitSectionProps) {
  return (
    <section className="relative min-h-[80vh] overflow-hidden">
      <div className={`flex min-h-[80vh] flex-col ${reversed ? "md:flex-row-reverse" : "md:flex-row"}`}>
        <motion.div
          initial={{ opacity: 0, x: reversed ? 60 : -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="flex flex-1 flex-col justify-center px-6 py-20 md:px-16"
        >
          <h2 className="font-display text-6xl font-extrabold leading-none md:text-8xl">
            <span className="block text-muted/40">{titleTop}</span>
            <span className="block text-accent">{titleBottom}</span>
          </h2>
          <p className="mt-6 max-w-md text-muted">{description}</p>
          <Link
            href={href}
            className="mt-8 inline-flex w-fit items-center gap-2 border-b border-accent pb-1 text-sm uppercase tracking-[0.3em] text-accent transition-colors hover:text-foreground"
          >
            Explore →
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative flex-1 min-h-[50vh]"
        >
          <Image src={image} alt={titleBottom} fill className="object-cover" unoptimized />
          <div className="absolute inset-0 bg-gradient-to-r from-background/40 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
