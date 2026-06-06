"use client";

import { testimonial } from "@/data/content";
import { Reveal } from "@/components/argi/Reveal";
import { motion } from "framer-motion";

export function TestimonialSection() {
  return (
    <section className="section-padding relative">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <motion.blockquote
            className="glass-card relative rounded-3xl p-10 md:p-16"
            whileHover={{ boxShadow: "0 0 60px rgba(204,255,0,0.08)" }}
          >
            <span className="font-display text-6xl text-accent/30">&ldquo;</span>
            <p className="mt-4 text-xl leading-relaxed md:text-2xl">{testimonial.quote}</p>
            <footer className="mt-8 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center font-display text-accent">
                {testimonial.author[0]}
              </div>
              <div>
                <p className="font-medium">{testimonial.author}</p>
                <p className="text-sm text-muted">{testimonial.role}</p>
              </div>
            </footer>
          </motion.blockquote>
        </Reveal>
      </div>
    </section>
  );
}
