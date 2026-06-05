"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  label: string;
  title: string;
  highlight?: string;
  description?: string;
}

export function PageHeader({ label, title, highlight, description }: PageHeaderProps) {
  return (
    <header className="mx-auto max-w-7xl px-6 pb-16 pt-32">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-mono text-xs uppercase tracking-[0.4em] text-accent"
      >
        {label}
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="font-display mt-4 text-5xl font-extrabold md:text-7xl lg:text-8xl"
      >
        {title}
        {highlight && (
          <>
            <br />
            <span className="text-accent">{highlight}</span>
          </>
        )}
      </motion.h1>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg text-muted"
        >
          {description}
        </motion.p>
      )}
    </header>
  );
}
