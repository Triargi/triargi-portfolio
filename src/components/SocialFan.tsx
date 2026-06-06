"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { galleryItems } from "@/data/content";

const rotations = [-12, -6, 0, 6, 12];
const offsets = [-80, -40, 0, 40, 80];

export function SocialFan() {
  const items = galleryItems.slice(0, 5);

  return (
    <div className="relative flex h-[420px] items-end justify-center">
      {items.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 60, rotate: rotations[i] }}
          whileInView={{ opacity: 1, y: 0, rotate: rotations[i] }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.6 }}
          className="social-fan-card absolute h-72 w-44 md:h-80 md:w-48"
          style={{
            transform: `rotate(${rotations[i]}deg) translateX(${offsets[i]}px)`,
            zIndex: i === 2 ? 10 : 5 - Math.abs(i - 2),
          }}
        >
          <Image src={item.image} alt={item.title} fill className="object-cover" unoptimized />
        </motion.div>
      ))}
    </div>
  );
}
