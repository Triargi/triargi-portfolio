"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  label: string;
  title: string;
  highlight?: string;
  description?: string;
  dark?: boolean;
}

export function PageHeader({ label, title, highlight, description, dark = false }: PageHeaderProps) {
  return (
    <header className={`mx-auto max-w-[1400px] px-6 pb-16 pt-32 md:px-10 ${dark ? "section-dark" : "section-light"}`}>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xs uppercase tracking-[0.4em] text-accent"
      >
        {label}
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-4"
      >
        <span className="font-display block text-6xl tracking-wider md:text-8xl">{title.toUpperCase()}</span>
        {highlight && (
          <span className="font-serif-display mt-2 block text-5xl italic text-accent md:text-7xl">
            {highlight}
          </span>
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
