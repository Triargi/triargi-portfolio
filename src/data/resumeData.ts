export const siteConfig = {
  name: "Muhammad Triargi",
  title: "Growth Marketing | Go-To-Market | AI Automation",
  headlineLine: "Growth Marketing • Go-To-Market • AI Automation",
  professionalSummary:
    "Growth marketer in Jakarta with around 5 years in campaigns and business development. I now lead go-to-market work for B2B software and AI companies in Europe, from positioning and launches to outbound campaigns and the automations behind them. Before that I ran campaigns at Tokopedia, Janji Jiwa, Tentang Anak and Shopee.",
  email: "muhammadtriargi@gmail.com",
  phone: "(+62) 878-8393-4246",
  location: "Jakarta, Indonesia",
  linkedin: "https://www.linkedin.com/in/muhammad-triargi/",
  github: "https://github.com/Triargi",
  calendly: "https://calendly.com/muhammadtriargi",
  resumeUrl: "/resume.pdf",
};

export const availabilityPersona = {
  contactIntro:
    "I'm looking for my next full-time role in growth, go-to-market, campaigns, product marketing or account management.",
  contactAiNote:
    "I work best in small teams where I can plan the campaign, write it, build the automation and report on what it sold.",
  contactReach: "Email is the fastest way to reach me. You can also book a call on Calendly.",
  contactLocationNote: "Based in Jakarta, Indonesia (GMT+7). Open to remote roles and to US or EU working hours.",
  heroAiNote:
    "Open to full-time roles, remote or in Jakarta. Happy to work US or EU hours.",
  chips: [
    { label: "Open to work", variant: "default" as const },
    { label: "Growth & GTM", variant: "default" as const },
    { label: "AI-first teams", variant: "ai" as const },
    { label: "Remote worldwide", variant: "default" as const },
  ],
};

export const heroMetrics = [
  {
    value: "+379%",
    label: "Transactions",
    icon: "trend",
    tooltip: "Tokopedia campaigns",
    href: "#case-studies",
    parallax: 6,
  },
  {
    value: "31",
    label: "Sales Opportunities",
    icon: "chart",
    tooltip: "B2B outbound built from zero",
    href: "#case-studies",
    parallax: 5,
  },
  {
    value: "+25%",
    label: "Total Sales",
    icon: "sales",
    tooltip: "Tentang Anak",
    href: "#case-studies",
    parallax: 3,
  },
  {
    value: "14.8%",
    label: "Win-back Conversion",
    icon: "funnel",
    tooltip: "Janji Jiwa",
    href: "#case-studies",
    parallax: 4,
  },
  {
    value: "#9",
    label: "On Product Hunt",
    icon: "target",
    tooltip: "AI startup launch",
    href: "#case-studies",
    parallax: 7,
  },
];

export const loadingKeywords = [
  "GO-TO-MARKET",
  "LAUNCHES",
  "N8N",
  "CLAUDE",
  "SQL",
  "CRM",
];

export const capabilityFrameworkSteps = [
  { step: "01", label: "Go-To-Market" },
  { step: "02", label: "Campaigns" },
  { step: "03", label: "Automation" },
  { step: "04", label: "Product" },
] as const;

export const capabilities = [
  {
    id: "campaign",
    step: "01",
    title: "Go-To-Market & Launches",
    description:
      "I decide who to sell to and what to say, then launch it. That covers segments, offers, positioning, launch pages and outbound email.",
    chips: ["Positioning", "Segments", "Launches", "Outbound"],
    accent: "cyan" as const,
  },
  {
    id: "analytics",
    step: "02",
    title: "Campaigns & Analytics",
    description:
      "I plan and run campaigns across ads, CRM and marketplaces, and use SQL and dashboards to decide what to stop and what to scale.",
    chips: ["Paid ads", "CRM", "SQL", "Reporting"],
    accent: "cyan" as const,
  },
  {
    id: "tools",
    step: "03",
    title: "AI & Automation",
    description:
      "I build workflows in n8n and Claude that find companies to contact, draft emails and keep the CRM up to date. A person approves the important steps.",
    chips: ["n8n", "Claude", "HubSpot", "APIs"],
    accent: "cyan" as const,
  },
  {
    id: "product",
    step: "04",
    title: "Product & Onboarding",
    description:
      "I write requirements and user flows, launch the product and train the people who use it, as I did for a paid campaign product at Tokopedia.",
    chips: ["Requirements", "User flows", "Training", "Adoption"],
    accent: "cyan" as const,
  },
];

export const experience = [
  {
    company: "Digital Shots",
    role: "Go-To-Market & Pipeline Consultant",
    period: "Sep 2026 – Present",
    highlights: [
      "Built outbound from zero for a B2B software client in Europe. It has produced 31 sales opportunities.",
      "Led the launch of a private AI product for an EU startup, which finished #9 Product of the Day on Product Hunt.",
      "Built an n8n workflow that uses Claude to spot companies with buying signals every morning and draft emails for review.",
      "Scored 18,500+ companies against five written criteria, so sales could start with the best-fit accounts.",
    ],
    metrics: [{ label: "Opportunities", value: "31" }, { label: "Product Hunt", value: "#9" }],
    featured: true,
  },
  {
    company: "Tentang Anak",
    role: "Lead Specialist, Commerce – Digital Ads",
    period: "Feb 2026 – Mar 2026",
    highlights: [
      "Brought brand, creative, influencer, live and affiliate teams into one campaign plan, with a weekly report used by 8+ teams.",
      "Total sales rose 25% while cost per order fell, with ads run together with an agency.",
    ],
    metrics: [{ label: "Sales", value: "+25%" }],
    featured: false,
  },
  {
    company: "Janji Jiwa",
    role: "Growth & Performance Marketing Manager",
    period: "Sep 2025 – Dec 2025",
    highlights: [
      "Hit 120% of the sales target on a Jiwa+ app campaign by picking products and offers from sales data.",
      "Won back lapsed customers at a 14.8% conversion rate with offers matched to each customer segment.",
      "Built the performance tracker leadership used across the app, stores, food delivery and marketplaces.",
    ],
    metrics: [{ label: "Win-back", value: "14.8%" }, { label: "Target", value: "120%" }],
    featured: false,
  },
  {
    company: "TikTok by Tokopedia",
    role: "Campaign Management, Central Campaign",
    period: "Jun 2024 – Jul 2025",
    highlights: [
      "Ran category campaigns across Tokopedia and TikTok Shop with brands, sales and creative teams.",
      "Used SQL to choose which customers to target and find what lifted activity and conversion.",
    ],
    metrics: [{ label: "Channels", value: "Tokopedia + TikTok Shop" }],
    featured: false,
  },
  {
    company: "Tokopedia",
    role: "Product Strategy & Monetization Specialist",
    period: "Jan 2024 – Jun 2024",
    highlights: [
      "Launched the Enterprise Marketing System, a paid campaign product for major brands.",
      "Wrote the requirements and user flow, then trained merchants to use it.",
    ],
    metrics: [{ label: "Product", value: "EMS" }],
    featured: false,
  },
  {
    company: "Tokopedia",
    role: "Campaign Strategist",
    period: "Jan 2022 – Jan 2024",
    highlights: [
      "Grew transactions 379% through better customer segments and category mix, on campaigns worth IDR 70B+ in monthly GMV.",
      "Named Best Achiever of Physical Goods in May 2023.",
    ],
    metrics: [{ label: "Transactions", value: "+379%" }, { label: "Monthly GMV", value: "IDR 70B+" }],
    featured: false,
  },
  {
    company: "Shopee",
    role: "Business Development, Account Manager",
    period: "Apr 2021 – Jan 2022",
    highlights: [
      "Added IDR 600M+ in revenue by managing and growing 50 FMCG and retail brands on Shopee Mall.",
      "Sold campaign and ad packages, built account plans and ran business reviews with each brand.",
    ],
    metrics: [{ label: "Revenue", value: "IDR 600M+" }],
    featured: false,
  },
];

export type CaseStudyMetric = {
  label: string;
  value: string;
};

export type CaseStudy = {
  id: string;
  caseNumber: string;
  company: string;
  title: string;
  brandKey: string;
  problem: string;
  approach: string;
  summary: string;
  outcomes: CaseStudyMetric[];
  tags: string[];
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "b2b-outbound",
    caseNumber: "01",
    company: "B2B software company, Europe",
    title: "Outbound Built From Zero",
    brandKey: "",
    problem:
      "The company had a strong technical product, but no outbound, no lead data and no way to tell which companies were worth contacting.",
    approach:
      "I scored the market, chose the segments, wrote the offers and emails, set up the sending, and built an n8n and Claude workflow that finds companies with a reason to buy. The best result came from one conference campaign to fewer than 200 people.",
    summary:
      "Built the targeting, messages, sending and automation for a company that had no outbound.",
    outcomes: [
      { label: "Sales opportunities", value: "31" },
      { label: "Companies scored", value: "18,500+" },
      { label: "From one event", value: "15" },
      { label: "Sources checked daily", value: "140+" },
    ],
    tags: ["Go-To-Market", "Outbound", "n8n", "Claude", "HubSpot"],
    featured: true,
  },
  {
    id: "ai-launch",
    caseNumber: "02",
    company: "AI startup, EU",
    title: "Launching a Private AI Product",
    brandKey: "",
    problem:
      "",
    approach:
      "",
    summary:
      "People found the product hard to explain. I led with what buyers cared about, keeping their files private, and used that message on the launch page, in ads and with creators.",
    outcomes: [
      { label: "Product Hunt", value: "#9" },
      { label: "Comments", value: "90" },
    ],
    tags: ["Positioning", "Product launch", "Creators", "Paid ads"],
  },
  {
    id: "tokopedia-campaigns",
    caseNumber: "03",
    company: "Tokopedia",
    title: "Growing Marketplace Campaigns",
    brandKey: "Tokopedia",
    problem:
      "",
    approach:
      "",
    summary:
      "Large monthly campaigns were reaching customers too broadly. I used SQL to build better customer segments and changed the category mix.",
    outcomes: [
      { label: "Transactions", value: "+379%" },
      { label: "Monthly GMV", value: "IDR 70B+" },
    ],
    tags: ["Segmentation", "SQL", "Campaigns"],
  },
  {
    id: "janji-jiwa-winback",
    caseNumber: "04",
    company: "Janji Jiwa",
    title: "Winning Back Lapsed Customers",
    brandKey: "Janji Jiwa",
    problem:
      "",
    approach:
      "",
    summary:
      "Many app customers had stopped ordering. I matched offers to each customer segment, and picked campaign products from sales data.",
    outcomes: [
      { label: "Win-back conversion", value: "14.8%" },
      { label: "Jiwa+ sales target", value: "120%" },
    ],
    tags: ["CRM", "Lifecycle", "Offers"],
  },
];

export const projects = [
  {
    id: "buying-signals",
    title: "Buying Signal Finder",
    category: "n8n · Claude",
    period: "2026",
    description:
      "Checks news and job sources every morning, uses Claude to pick out companies with a reason to buy, finds contacts and drafts emails for a person to review.",
    deliverable: "Daily list of companies and draft emails",
    tags: ["n8n", "Claude API", "REST APIs", "Automation"],
  },
  {
    id: "enterprise-marketing",
    title: "Enterprise Marketing System",
    category: "Product · Monetization",
    period: "Jan 2024 – Jun 2024",
    description:
      "A paid campaign product for major brands on Tokopedia. I wrote the requirements and user flow, then trained merchants to use it.",
    deliverable: "Requirements, user flow and merchant training",
    tags: ["Requirements", "User flow", "Monetization", "Training"],
  },
  {
    id: "c-level-tracker",
    title: "Leadership Performance Tracker",
    category: "Reporting · Dashboards",
    period: "Sep 2025 – Dec 2025",
    description:
      "One view of sales and campaign results at Janji Jiwa across the app, stores, food delivery and marketplaces.",
    deliverable: "Performance tracker for leadership reviews",
    tags: ["Dashboard", "Reporting", "Growth"],
  },
  {
    id: "campaign-ml",
    title: "Campaign Response Prediction",
    category: "Python · Machine Learning",
    period: "Jan 2023 – Feb 2023",
    description:
      "A model that predicts which customers will accept a marketing campaign. Won best final project at the Rakamin Academy data science program.",
    deliverable: "Classification model",
    tags: ["Python", "Machine Learning", "Marketing Analytics"],
  },
];

export const skillCategories = [
  {
    id: "gtm",
    title: "Go-To-Market",
    tabLabel: "Go-To-Market",
    description: "Choosing who to sell to, what to say and how to launch.",
    appliedTo: ["Launches", "Outbound", "Events"],
    skills: [
      "Positioning",
      "Segmentation",
      "Product Launches",
      "Cold Email",
      "Account-Based Email",
      "Email Deliverability",
      "Sales Copy",
      "SEO Content",
      "Creator Partnerships",
    ],
  },
  {
    id: "campaign",
    title: "Campaigns & CRM",
    tabLabel: "Campaigns & CRM",
    description: "Planning and running campaigns across ads, CRM and marketplaces.",
    appliedTo: ["Customer win-back", "Marketplace campaigns", "Paid ads"],
    skills: [
      "Meta Ads",
      "Google Ads",
      "LinkedIn Ads",
      "Reddit and X Ads",
      "Lifecycle Marketing",
      "WhatsApp Broadcasts",
      "Push Notifications",
      "Account Management",
    ],
  },
  {
    id: "applied-ai",
    title: "AI & Automation",
    tabLabel: "AI & Automation",
    description: "Workflows that save manual work, with a person checking the important steps.",
    appliedTo: ["Lead research", "Email drafts", "CRM updates"],
    skills: [
      "n8n",
      "Claude",
      "Claude API",
      "Claude Skills",
      "Prompt Writing",
      "REST APIs",
      "ChatGPT",
      "Cursor",
    ],
  },
  {
    id: "analytics",
    title: "Data & Analytics",
    tabLabel: "Analytics",
    description: "Finding what worked and what to do next.",
    appliedTo: ["Customer segments", "Campaign reports", "Dashboards"],
    skills: [
      "SQL",
      "BigQuery",
      "Python",
      "Excel",
      "GA4",
      "Looker Studio",
      "Tableau",
      "A/B Testing",
      "Funnel Analysis",
      "UTM Tracking",
    ],
  },
  {
    id: "tools",
    title: "Sales & CRM Tools",
    tabLabel: "Tools",
    description: "Tools I have used at work.",
    appliedTo: ["Pipeline tracking", "Outreach", "Broadcasts"],
    skills: [
      "HubSpot",
      "Pipedrive",
      "Apollo",
      "Instantly",
      "Braze",
      "Netcore Cloud",
      "Qontak",
    ],
  },
];

export type AwardCategory = "award" | "speaking" | "program" | "education";

export const awards: {
  title: string;
  org: string;
  year: string;
  category: AwardCategory;
  categoryLabel: string;
}[] = [
  {
    title: "Best Achiever of Physical Goods",
    org: "Tokopedia",
    year: "May 2023",
    category: "award",
    categoryLabel: "Award",
  },
  {
    title: "Speaker at PGSO Hall of Fame Event",
    org: "Tokopedia",
    year: "May 2023",
    category: "speaking",
    categoryLabel: "Speaking",
  },
  {
    title: "1st Place, Best Final Project",
    org: "Rakamin Academy Data Science Program",
    year: "Oct 2022 – Mar 2023",
    category: "award",
    categoryLabel: "Award",
  },
  {
    title: "Rakamin Academy Data Science Program",
    org: "Rakamin Academy",
    year: "Oct 2022 – Mar 2023",
    category: "program",
    categoryLabel: "Certification",
  },
  {
    title: "Generasi GIGIH by GOJEK Data Analyst Program",
    org: "GOJEK",
    year: "May 2021 – Sep 2021",
    category: "program",
    categoryLabel: "Certification",
  },
  {
    title: "Bachelor of Engineering, Geodesy and Geomatics",
    org: "Institut Teknologi Bandung (ITB)",
    year: "Sep 2020",
    category: "education",
    categoryLabel: "Education",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
