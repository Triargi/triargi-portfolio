"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { brand, links } from "@/data/content";
import { useTranslation } from "@/contexts/LanguageContext";

export default function ContactPage() {
  const { t } = useTranslation();

  const contactItems = [
    { label: t.contact.email, value: brand.businessEmail, href: links.email },
    { label: t.contact.phone, value: brand.phone, href: `tel:${brand.phone.replace(/[^+\d]/g, "")}` },
    { label: t.contact.linkedin, value: "linkedin.com/in/muhammad-triargi", href: links.linkedin },
    { label: t.contact.github, value: "github.com/Triargi", href: links.github },
    { label: t.contact.threads, value: "@mtriargi", href: links.threads },
    { label: t.contact.timezone, value: t.contact.timezoneValue, href: undefined },
  ];

  return (
    <main>
      <PageHeader label={t.contact.label} title={t.contact.title} highlight={t.contact.highlight} description={t.contact.desc} />

      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            {contactItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-border p-6"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-muted">{item.label}</p>
                {item.href ? (
                  <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="mt-2 block font-display text-lg font-bold text-accent hover:underline">
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-2 font-display text-lg font-bold">{item.value}</p>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center rounded-2xl border border-accent/20 bg-accent/5 p-12 text-center"
          >
            <div className="relative mb-6 h-24 w-24 overflow-hidden rounded-full border-2 border-accent/40">
              <Image src={brand.profileImage} alt="Muhammad Triargi" fill className="object-cover object-top" />
            </div>
            <p className="font-display text-3xl font-bold">{t.brand.available}</p>
            <p className="mt-4 text-muted">{t.home.contactDesc}</p>
            <div className="mt-10 flex flex-col gap-4">
              <a href={links.email} className="rounded-full bg-accent px-8 py-3 text-sm font-medium uppercase tracking-[0.15em] text-background transition-transform hover:scale-105">
                {t.contact.sendEmail}
              </a>
              <a
                href={brand.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-accent px-8 py-3 text-sm uppercase tracking-[0.15em] text-accent transition-all hover:bg-accent hover:text-background"
              >
                {t.contact.bookCall}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
