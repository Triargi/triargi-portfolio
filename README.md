# triargi-portfolio

Personal portfolio for **Muhammad Triargi**, a Campaign Performance and Growth Analytics professional with experience across e-commerce, retail, FMCG, and digital consumer businesses.

**Live site:** [triargi-portfolio.vercel.app](https://triargi-portfolio.vercel.app)

---

## Overview

This project is a single-page portfolio built with Next.js. It presents professional experience, case studies, projects, skills, and contact details in a cinematic, performance-focused layout inspired by modern product marketing sites.

The site is designed to communicate both core strengths (campaign performance, CRM lifecycle, analytics, and execution) and an active transition into applied AI workflows, product systems, and automation.

---

## Features

- **Hero** — Headline, portrait, animated metrics, brand marquee, and primary CTAs
- **Capabilities** — Four-pillar framework for campaign, analytics, tools, and product operations
- **Experience timeline** — Work history with highlights and performance metrics
- **Case studies** — Featured and supporting impact stories with measurable outcomes
- **Projects** — Selected work across analytics, CRM, ML, and product operations
- **Capability matrix** — Filterable skill categories including Applied AI & Automation
- **Awards & credentials** — Recognition, programs, and certifications
- **Contact** — Availability status, email, LinkedIn, Calendly, phone, and resume download

### UX & interaction

- Cinematic loading screen with boot progress
- Smooth scrolling via Lenis
- Framer Motion and GSAP-driven section reveals and micro-interactions
- Custom cursor, magnetic buttons, and glow cards on desktop
- Reduced-motion and mobile-friendly fallbacks
- Below-fold lazy loading for performance

---

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion, GSAP, Lenis |
| 3D | React Three Fiber, Three.js |
| Fonts | Inter, Space Grotesk, JetBrains Mono |
| Deployment | Vercel |

---

## Project structure

```text
triargi-portfolio/
├── public/
│   ├── logo/           # Favicon and brand assets
│   └── resume.pdf      # Downloadable resume
├── src/
│   ├── app/            # Next.js App Router pages and global styles
│   ├── assets/         # Images, brand logos, portrait
│   ├── components/     # UI sections and motion primitives
│   │   └── home/       # Below-fold lazy-loaded sections
│   ├── data/
│   │   ├── resumeData.ts   # Primary content source (experience, skills, config)
│   │   └── heroBrands.ts   # Brand marquee data
│   ├── hooks/
│   └── lib/            # Motion, scroll, and utility helpers
└── package.json
```

Most portfolio content lives in `src/data/resumeData.ts`. Update that file to change copy, experience, case studies, projects, skills, and site configuration without touching layout code.

---

## Getting started

### Prerequisites

- Node.js 20+
- npm, pnpm, yarn, or bun

### Install and run

```bash
git clone https://github.com/Triargi/triargi-portfolio.git
cd triargi-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint |

---

## Content management

Key fields in `src/data/resumeData.ts`:

- `siteConfig` — Name, title, contact links, resume URL
- `availabilityPersona` — Open-to-work and AI-related availability copy
- `experience` — Work history
- `caseStudies` — Impact stories and metrics
- `projects` — Project cards
- `skillCategories` — Capability matrix tabs and skills
- `capabilities` — What I Do section
- `awards` — Awards, speaking, programs, education

Replace `public/resume.pdf` when the resume file changes.

---

## Deployment

The project is deployed on [Vercel](https://vercel.com). Pushes to the `main` branch trigger production deployments when the repository is connected to the Vercel project.

Manual deploy:

```bash
npx vercel deploy --prod
```

Planned production domain: [muhammadtriargi.com](https://muhammadtriargi.com)

---

## Author

**Muhammad Triargi**  
Campaign Performance · CRM Lifecycle · Growth Analytics · Applied AI Workflows

- Website: [triargi-portfolio.vercel.app](https://triargi-portfolio.vercel.app)
- LinkedIn: [linkedin.com/in/muhammad-triargi](https://www.linkedin.com/in/muhammad-triargi/)
- GitHub: [github.com/Triargi](https://github.com/Triargi)
- Email: muhammadtriargi@gmail.com

---

## License

Private repository. All rights reserved.
