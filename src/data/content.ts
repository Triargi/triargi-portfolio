export const brand = {
  signature: "MT",
  accent: "#00A3FF",
  accentSecondary: "#0066CC",
  businessEmail: "muhammadtriargi@gmail.com",
  phone: "(+62) 878-8393-4246",
  calendly: "https://calendly.com/muhammadtriargi",
  location: "Jakarta, Indonesia",
  profileImage: "/images/argi-profile.png",
};

export const links = {
  linkedin: "https://www.linkedin.com/in/muhammad-triargi/",
  github: "https://github.com/Triargi",
  threads: "https://www.threads.com/@mtriargi",
  email: `mailto:${brand.businessEmail}`,
};

export const navLinks = [
  { key: "home" as const, href: "/" },
  { key: "work" as const, href: "/work" },
  { key: "story" as const, href: "/story" },
  { key: "projects" as const, href: "/projects" },
  { key: "services" as const, href: "/services" },
  { key: "stack" as const, href: "/stack" },
  { key: "contact" as const, href: "/contact" },
];

export const socials = [
  { label: "LinkedIn", href: links.linkedin },
  { label: "GitHub", href: links.github },
  { label: "Threads", href: links.threads },
  { label: "Email", href: links.email },
];

export const galleryItems = [
  { id: 1, title: "Portfolio Website", year: "2026", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80", tag: "Next.js" },
  { id: 2, title: "AI Dashboard Concept", year: "2026", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", tag: "React" },
  { id: 3, title: "Marketing Landing Page", year: "2026", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80", tag: "UI/UX" },
  { id: 4, title: "COVID Insights Dashboard", year: "2021", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", tag: "Data Studio" },
  { id: 5, title: "Campaign ML Model", year: "2023", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80", tag: "Python" },
  { id: 6, title: "EMS Platform BRD", year: "2024", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80", tag: "Product" },
  { id: 7, title: "n8n Automation Flow", year: "2026", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80", tag: "Automation" },
  { id: 8, title: "Design System WIP", year: "2026", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80", tag: "Figma" },
];

export const timelinePhotos = [
  { location: "Muhammad Triargi, 2026", image: "/images/argi-profile.png", size: "large" as const },
  { location: "TikTok, 2024", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80", size: "medium" as const },
  { location: "Jiwa Group, 2025", image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80", size: "medium" as const },
  { location: "ITB, 2020", image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80", size: "small" as const },
  { location: "Shopee, 2021", image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80", size: "medium" as const },
  { location: "Building, 2026", image: "https://images.unsplash.com/photo-1531485603900-2b3e147245ec?w=800&q=80", size: "small" as const },
];

export const projects = [
  { season: "2026", name: "Portfolio Website", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80", stack: "Next.js · GSAP · Three.js" },
  { season: "2026", name: "AI Dashboard Concept", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80", stack: "React · TypeScript" },
  { season: "2026", name: "n8n Automation Hub", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80", stack: "n8n · Cursor AI" },
  { season: "2024", name: "EMS Platform (Tokopedia)", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80", stack: "Product · BRD" },
  { season: "2023", name: "Campaign ML Classifier", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80", stack: "Python · Scikit-learn" },
  { season: "2023", name: "Tokopedia Growth Engine", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80", stack: "SQL · Segmentation" },
  { season: "2021", name: "COVID Data Dashboard", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80", stack: "Data Studio" },
  { season: "2021", name: "Freusa E-Grocery", image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80", stack: "Founder · MSME" },
];

export const workAreas = [
  { title: "Front End Development", desc: "React, Next.js, TypeScript — performant, accessible interfaces.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80" },
  { title: "Growth & Performance", desc: "+440% uplift, funnel optimization, A/B testing, lifecycle CRM.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" },
  { title: "AI & Automation", desc: "Cursor, n8n, OpenClaw — intelligent workflows and AI integration.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80" },
  { title: "Product & Data Strategy", desc: "BRD creation, SQL analytics, GTM execution, stakeholder alignment.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80" },
];

export const recentResults = [
  { project: "Tentang Anak — Ads Optimization", result: "+25% sales", date: "Mar 2026" },
  { project: "Jiwa Group — CRM Lifecycle", result: "14.8% CVR reactivation", date: "Dec 2025" },
  { project: "Tokopedia — Campaign Growth", result: "+440% uplift", date: "2023" },
  { project: "Shopee Mall — Brand Revenue", result: "IDR 600M+ uplift", date: "2021" },
];

export const awards = [
  { title: "Best Achiever — Physical Goods", org: "Tokopedia", year: "2023" },
  { title: "1st Winner — Best Final Project", org: "Rakamin Academy", year: "2022" },
];

export const threadsPosts = [
  { title: "AI Agent vs ChatGPT — what's the real difference?", preview: "ChatGPT helps you think of the answer. AI Agent helps manage the flow." },
  { title: "Ngerti Digital Bareng — why I started this", preview: "Not because I know the most — I'm still learning too." },
];
