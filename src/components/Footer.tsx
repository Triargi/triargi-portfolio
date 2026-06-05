"use client";

import Link from "next/link";
import { brand, navLinks, socials } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/30">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-4xl font-bold">
              <span className="text-accent">{brand.signature}</span>
            </p>
            <p className="mt-4 max-w-xs text-muted">{brand.footerTagline}</p>
            <a
              href={`mailto:${brand.businessEmail}`}
              className="mt-6 inline-block text-sm text-accent hover:underline"
            >
              {brand.businessEmail}
            </a>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted">Pages</p>
            <nav className="mt-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm transition-colors hover:text-accent">
                  {link.label}
                </Link>
              ))}
              <Link href="/store" className="text-sm transition-colors hover:text-accent">
                Store
              </Link>
            </nav>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted">Follow On</p>
            <nav className="mt-4 flex flex-col gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-accent"
                >
                  {s.label}
                </a>
              ))}
            </nav>

            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.3em] text-muted">Sign Up</p>
              <form className="mt-3 flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 rounded-full border border-border bg-background px-4 py-2 text-sm outline-none focus:border-accent"
                />
                <button
                  type="submit"
                  className="rounded-full bg-accent px-4 py-2 text-xs font-medium uppercase tracking-wider text-background"
                >
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-muted">
            <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
