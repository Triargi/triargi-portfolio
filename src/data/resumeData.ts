export const siteConfig = {
  name: "Muhammad Triargi",
  title: "Growth & Product Strategist",
  email: "muhammad.triargi@email.com",
  linkedin: "https://linkedin.com/in/muhammadtriargi",
  github: "https://github.com/muhammadtriargi",
  resumeUrl: "/resume.pdf",
};

export const heroMetrics = [
  { label: "+440% Growth Uplift", icon: "trend" },
  { label: "70B+ Monthly GMV", icon: "chart" },
  { label: "25% Sales Increase", icon: "sales" },
  { label: "14.8% CRM Reactivation CVR", icon: "funnel" },
  { label: "120% Sales Target", icon: "target" },
];

export const loadingKeywords = [
  "+440% Growth",
  "70B+ GMV",
  "Product Ops",
  "SQL",
  "GTM",
  "Forecasting",
];

export const capabilities = [
  {
    id: "growth",
    title: "Growth Strategy",
    description:
      "Campaign planning, GTM execution, funnel optimization, lifecycle strategy, segmentation, and channel performance.",
    color: "#00C2FF",
  },
  {
    id: "product",
    title: "Product Operations",
    description:
      "BRD creation, stakeholder alignment, product adoption, training workshops, post-launch monitoring, and process improvement.",
    color: "#6BE7FF",
  },
  {
    id: "data",
    title: "Data & Insights",
    description:
      "SQL, Python, forecasting, ROI modeling, experimentation, dashboards, and insight storytelling for business decisions.",
    color: "#B6FF3B",
  },
  {
    id: "execution",
    title: "Cross-Functional Execution",
    description:
      "Aligning marketing, product, tech, creative, agency, operations, sales, and leadership teams into one execution rhythm.",
    color: "#8B7CFF",
  },
];

export const experience = [
  {
    company: "Tentang Anak",
    role: "Digital Ads Manager, Project-based",
    period: "Mar 2026 – Apr 2026",
    highlights: [
      "Audited the full ads funnel and competitor landscape",
      "Improved campaign quality through A/B testing, asset refinement, and budget optimization",
      "Increased overall sales by 25%",
      "Built weekly reporting system, automated monitoring dashboard, and ads improvement tracker",
      "Partnered with agency, brand, KOL, live, affiliate, creative, commerce, and data teams",
    ],
    metrics: [{ label: "Sales", value: "+25%" }],
    featured: false,
  },
  {
    company: "Janji Jiwa",
    role: "Growth and Performance Marketing Manager",
    period: "Sep 2025 – Dec 2025",
    highlights: [
      "Built company-wide performance tracker for C-level business reviews",
      "Built CRM journey funnel guidebook and planned gamification/loyalty system",
      "Forecasted 2026 GMV and optimized marketing budgets using ROI and channel efficiency data",
      "Developed multi-channel growth projects across ShopeeFood, GrabFood, GoFood, Jiwa+, walk-in, and TikTok/Tokopedia Go",
      "Achieved 14.8% CVR from churn-user reactivation and 120% sales target for Jiwa+ campaign",
    ],
    metrics: [
      { label: "CVR", value: "14.8%" },
      { label: "Target", value: "120%" },
    ],
    featured: false,
  },
  {
    company: "TikTok",
    role: "Campaign Strategy Specialist",
    period: "Jun 2024 – Jul 2025",
    highlights: [
      "Led end-to-end project management for integrated IP campaigns",
      "Built insight-driven GTM strategies",
      "Used SQL to analyze merchant and campaign performance",
      "Partnered with Product, Tech, Sales, and Creative teams",
      "Defined campaign ICP for push notifications, in-app inbox, email marketing, and CPAS",
    ],
    metrics: [{ label: "GTM", value: "IP Campaigns" }],
    featured: false,
  },
  {
    company: "Tokopedia",
    role: "Product Strategy and Monetization Specialist / Campaign Strategist",
    period: "Jan 2022 – Jun 2024",
    highlights: [
      "Developed Enterprise Marketing System by creating a complete BRD",
      "Ran stakeholder negotiation, product socialization, and training workshops",
      "Built merchant uplift assessment platform using historical performance data",
      "Generated over 70B monthly GMV",
      "Boosted performance by 440% in two months",
      "Increased transactions by 379%",
      "Reduced bounce rate by 21% through search relevance and user flow optimization",
    ],
    metrics: [
      { label: "GMV", value: "70B+" },
      { label: "Growth", value: "+440%" },
      { label: "Transactions", value: "+379%" },
    ],
    featured: true,
  },
  {
    company: "Shopee",
    role: "Business Development - Relationship Manager",
    period: "Apr 2021 – Jan 2022",
    highlights: [
      "Drove over IDR 600M revenue uplift for Shopee Mall brand",
      "Managed sales strategies for 50 official shops",
      "Used commercial strategy, performance analytics, and marketing execution",
    ],
    metrics: [{ label: "Revenue", value: "600M+" }],
    featured: false,
  },
];

export const caseStudies = [
  {
    id: "campaign-growth",
    title: "Campaign Growth System",
    problem:
      "Campaign performance needed stronger segmentation, lifecycle logic, and channel mix optimization.",
    action:
      "Used user segmentation, market trend analysis, tactical growth experiments, and channel optimization.",
    result:
      "Generated 70B+ monthly GMV, +440% growth uplift, and +379% transaction increase.",
    chartType: "line" as const,
  },
  {
    id: "product-ops",
    title: "Product Operations System",
    problem:
      "Merchant campaign monetization needed a structured system and scalable product workflow.",
    action:
      "Created BRD for Enterprise Marketing System, aligned stakeholders, ran product socialization, and supported adoption.",
    result:
      "Improved campaign monetization workflow and enabled product enhancement for payment and reinvestment flows.",
    chartType: "bar" as const,
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing Optimization",
    problem:
      "Ads funnel needed clearer structure, higher quality, and stronger monitoring.",
    action:
      "Audited funnel, improved campaign assets, ran A/B testing, optimized CTR/CVR/ROAS, and built reporting dashboard.",
    result:
      "Increased sales by 25% and improved weekly communication across agency and internal teams.",
    chartType: "funnel" as const,
  },
];

export const projects = [
  {
    id: "campaign-ml",
    title: "Marketing Campaign Acceptance Optimization",
    category: "Python / Machine Learning / Marketing Analytics",
    description:
      "Built a machine learning classification model with hyperparameter tuning to improve campaign acceptance prediction and support more accurate marketing decisions.",
    tags: ["Python", "Machine Learning", "Classification", "Marketing Analytics"],
  },
  {
    id: "covid-dashboard",
    title: "COVID-19 Data Insights Dashboard",
    category: "Dashboard / Public Data / Time-Series",
    description:
      "Created a national-level trend dashboard using segmentation and time-series analysis to communicate public data insights clearly.",
    tags: ["Google Data Studio", "Dashboard", "Segmentation", "Time-Series"],
  },
  {
    id: "enterprise-marketing",
    title: "Enterprise Marketing System",
    category: "Product Operations / BRD / Monetization",
    description:
      "Developed a structured product requirement framework for a post-paid merchant payment platform, covering objectives, stakeholders, scope, requirements, and timeline.",
    tags: ["Product Ops", "BRD", "Monetization", "Stakeholder Management"],
  },
  {
    id: "c-level-tracker",
    title: "C-Level Performance Tracker",
    category: "Growth Analytics / Executive Reporting",
    description:
      "Built a performance tracking system for leadership reviews to monitor promotion-level business performance and improve decision-making speed.",
    tags: ["Dashboard", "Growth Analytics", "Executive Reporting", "Performance Management"],
  },
];

export const skillCategories = [
  {
    id: "analytics",
    title: "Analytics & Technical",
    skills: [
      "SQL",
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "R",
      "Forecasting",
      "Experimentation",
      "A/B Testing",
      "ROI Modeling",
    ],
  },
  {
    id: "tools",
    title: "Tools",
    skills: [
      "Tableau",
      "Looker Studio",
      "Google Data Studio",
      "Jupyter Notebook",
      "BigQuery",
      "Excel",
      "Braze",
      "Netcore Cloud",
      "Google Workspace",
    ],
  },
  {
    id: "product",
    title: "Product & Growth",
    skills: [
      "Funnel Analysis",
      "Feature Adoption",
      "GTM",
      "Lifecycle & CRM",
      "Segmentation",
      "Monetization",
      "Insight Storytelling",
    ],
  },
  {
    id: "soft",
    title: "Soft Skills",
    skills: [
      "Stakeholder Management",
      "Cross-Functional Alignment",
      "Structured Communication",
      "Strategic Problem-Solving",
    ],
  },
];

export const awards = [
  {
    title: "Best Achiever of Physical Goods",
    org: "Tokopedia",
    year: "May 2023",
  },
  {
    title: "Speaker at PGSO Hall of Fame Event",
    org: "Tokopedia",
    year: "",
  },
  {
    title: "1st Winner of Best Final Project Team",
    org: "Rakamin Academy Data Science Program",
    year: "",
  },
  {
    title: "Rakamin Academy Data Science Program",
    org: "Rakamin Academy",
    year: "",
  },
  {
    title: "Generasi GIGIH by GOJEK Data Analyst Program",
    org: "GOJEK",
    year: "",
  },
  {
    title: "Bachelor of Geodesy and Geomatics Engineering",
    org: "Institut Teknologi Bandung",
    year: "",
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
