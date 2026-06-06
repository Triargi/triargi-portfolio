"use client";

import { Reveal } from "@/components/argi/Reveal";
import { TextReveal } from "@/components/argi/TextReveal";
import { MagneticButton } from "@/components/argi/MagneticButton";

const posts = [
  { title: "From Growth to Code", date: "Coming Soon", tag: "Journey" },
  { title: "Building with Cursor & AI", date: "Coming Soon", tag: "AI" },
  { title: "n8n Workflows That Save Hours", date: "Coming Soon", tag: "Automation" },
];

export function BlogSection() {
  return (
    <section id="blog" className="section-padding relative border-t border-border">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Blog</p>
        </Reveal>
        <TextReveal text="Thoughts & Builds" className="font-display mt-4 text-4xl uppercase md:text-6xl" />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.title} delay={i * 0.1}>
              <article className="group rounded-2xl border border-border p-8 transition-all hover:border-accent/40 hover:-translate-y-1">
                <span className="text-[10px] uppercase tracking-wider text-accent">{post.tag}</span>
                <h3 className="mt-4 font-display text-xl uppercase group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{post.date}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-12 text-center">
            <MagneticButton href="https://www.threads.com/@mtriargi" variant="ghost" external>
              Follow on Threads ↗
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
