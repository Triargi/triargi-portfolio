"use client";

import { PageHeader } from "@/components/PageHeader";
import { useTranslation } from "@/contexts/LanguageContext";
import { brand, links } from "@/data/content";

export default function ResumePage() {
  const { t } = useTranslation();

  const handlePrint = () => window.print();

  return (
    <main>
      <PageHeader label={t.resume.label} title={t.resume.title} description={t.resume.desc} />

      <div className="mx-auto max-w-3xl px-6 pb-8 print:hidden">
        <button
          onClick={handlePrint}
          className="rounded-full bg-accent px-8 py-3 text-sm font-medium uppercase tracking-[0.15em] text-background transition-transform hover:scale-105"
        >
          {t.resume.print}
        </button>
      </div>

      <article className="resume-content mx-auto max-w-3xl px-6 pb-32 text-sm leading-relaxed print:px-0 print:pb-0">
        <header className="border-b border-border pb-6">
          <h1 className="font-display text-3xl font-bold">Muhammad Triargi</h1>
          <p className="mt-1 text-muted">Growth Strategy · Project Management · Product Operations · Web Development</p>
          <p className="mt-3 text-muted">
            {brand.phone} · {brand.businessEmail} ·{" "}
            <a href={links.linkedin} className="text-accent">linkedin.com/in/muhammad-triargi</a> · Jakarta, ID
          </p>
        </header>

        <section className="mt-8">
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-accent">Professional Summary</h2>
          <p className="mt-3 text-muted">
            Analytical Growth & Product Strategist with 5+ years across e-commerce, retail, and FMCG — now transitioning into web development. 
            Driven +440% growth uplift, 70B+ GMV, and multi-channel performance optimization. Building modern websites with Next.js, 
            React, and AI-powered workflows (Cursor, n8n). Strong foundation in SQL, Python, GTM execution, and cross-functional leadership.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-accent">Experience</h2>
          <div className="mt-4 space-y-6">
            {[
              { company: "Tentang Anak", role: "Digital Ads Manager (Project-based)", period: "Mar 2026 – Apr 2026", highlights: ["+25% sales via ads optimization", "Automated reporting dashboard", "Cross-functional campaign management"] },
              { company: "Janji Jiwa", role: "Growth & Performance Marketing Manager", period: "Sep 2025 – Dec 2025", highlights: ["C-level performance tracker", "CRM & loyalty system implementation", "14.8% CVR churn reactivation"] },
              { company: "TikTok (ByteDance)", role: "Campaign Strategy Specialist", period: "Jun 2024 – Jul 2025", highlights: ["Integrated IP campaigns", "SQL merchant analytics", "ICP definition for campaigns"] },
              { company: "Tokopedia", role: "Product Strategy & Campaign Strategist", period: "Jan 2022 – Jun 2024", highlights: ["+440% performance uplift", "70B+ monthly GMV", "EMS platform BRD & launch"] },
              { company: "Shopee", role: "Business Development — Relationship Manager", period: "Apr 2021 – Jan 2022", highlights: ["IDR 600M+ revenue uplift", "50 Shopee Mall brands managed"] },
            ].map((job) => (
              <div key={job.company + job.period}>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-bold">{job.company} — {job.role}</p>
                  <p className="text-muted">{job.period}</p>
                </div>
                <ul className="mt-2 list-inside list-disc text-muted">
                  {job.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-accent">Projects</h2>
          <ul className="mt-4 space-y-3 text-muted">
            <li><strong>Portfolio Website (2026)</strong> — Next.js, GSAP, Three.js, bilingual EN/ID</li>
            <li><strong>Campaign ML Classifier (2023)</strong> — Python, Scikit-learn, hyperparameter tuning</li>
            <li><strong>COVID Data Dashboard (2021)</strong> — Google Data Studio, national trend analysis</li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-accent">Skills</h2>
          <p className="mt-3 text-muted">
            <strong>Web:</strong> Next.js, React, TypeScript, Tailwind CSS, GSAP, Framer Motion, Figma<br />
            <strong>AI & Automation:</strong> Cursor AI, n8n, OpenClaw<br />
            <strong>Analytics:</strong> SQL, Python, A/B Testing, Tableau, BigQuery, ROI Modeling, Forecasting
          </p>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-accent">Education</h2>
          <p className="mt-3 text-muted">
            Institut Teknologi Bandung — Bachelor of Geodesy and Geomatics Engineering (2020)
          </p>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-accent">Awards</h2>
          <ul className="mt-3 list-inside list-disc text-muted">
            <li>Best Achiever — Physical Goods, Tokopedia (2023)</li>
            <li>1st Winner — Best Final Project, Rakamin Academy Data Science (2022)</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
