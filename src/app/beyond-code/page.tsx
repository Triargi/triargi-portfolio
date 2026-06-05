"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { beyondCodeItems } from "@/data/content";

export default function BeyondCodePage() {
  return (
    <main>
      <PageHeader
        label="Personal Brand"
        title="Beyond"
        highlight="Code"
        description="Campaigns, community work, content creation, and promotional materials for the community."
      />

      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="space-y-16">
          {beyondCodeItems.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col gap-8 md:flex-row md:items-center ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="relative h-72 flex-1 overflow-hidden rounded-2xl">
                <Image src={item.image} alt={item.title} fill className="object-cover" unoptimized />
              </div>
              <div className="flex-1">
                <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="font-display mt-2 text-4xl font-bold">{item.title}</h2>
                <p className="mt-4 text-lg text-muted">{item.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}
