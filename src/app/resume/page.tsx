"use client";

import { PageHeader } from "@/components/PageHeader";
import { useTranslation } from "@/contexts/LanguageContext";
import { brand, links } from "@/data/content";

export default function ResumePage() {
  const { t } = useTranslation();

  return (
    <main className="section-light topo-bg min-h-screen">
      <PageHeader label={t.resume.label} title={t.resume.title} description={t.resume.desc} />

      <div className="mx-auto max-w-3xl px-6 pb-8 print:hidden md:px-10">
        <button onClick={() => window.print()} className="btn-accent">
          {t.resume.print}
        </button>
      </div>

      <article className="resume-content mx-auto max-w-3xl px-6 pb-32 text-sm leading-relaxed md:px-10">
        <header className="border-b border-border pb-6">
          <h1 className="font-display text-4xl tracking-wider">MUHAMMAD TRIARGI</h1>
          <p className="mt-2 text-muted">Growth Strategy · Web Development · AI Automation</p>
          <p className="mt-3 text-muted">
            {brand.phone} · {brand.businessEmail} ·{" "}
            <a href={links.linkedin} className="text-accent">linkedin.com/in/muhammad-triargi</a>
          </p>
        </header>

        <section className="mt-8">
          <h2 className="font-display text-lg tracking-wider text-accent">PROFESSIONAL SUMMARY</h2>
          <p className="mt-3 text-muted">
            Growth & Product Strategist with 5+ years across e-commerce and FMCG — now building modern websites with Next.js, React, and AI-powered workflows. Driven +440% growth uplift and 70B+ GMV.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-lg tracking-wider text-accent">EXPERIENCE</h2>
          <div className="mt-4 space-y-6 text-muted">
            {[
              { company: "Tentang Anak", role: "Digital Ads Manager", period: "Mar – Apr 2026", highlights: ["+25% sales via ads optimization"] },
              { company: "Janji Jiwa", role: "Growth Manager", period: "Sep – Dec 2025", highlights: ["CRM lifecycle, 14.8% CVR reactivation"] },
              { company: "TikTok", role: "Campaign Strategy", period: "Jun 2024 – Jul 2025", highlights: ["SQL analytics, IP campaigns"] },
              { company: "Tokopedia", role: "Campaign Strategist", period: "Jan 2022 – Jun 2024", highlights: ["+440% uplift, 70B+ GMV"] },
            ].map((job) => (
              <div key={job.company}>
                <p className="font-bold text-[#0a0a0a]">{job.company} — {job.role} <span className="font-normal text-muted">({job.period})</span></p>
                <ul className="mt-1 list-inside list-disc">
                  {job.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-lg tracking-wider text-accent">EDUCATION</h2>
          <p className="mt-3 text-muted">Institut Teknologi Bandung — Geodesy & Geomatics Engineering (2020)</p>
        </section>
      </article>
    </main>
  );
}
