import type { Route } from "next";

export const brandStatementEyebrow = "OUR FOCUS";

export type ClientWorkCase = {
  id: string;
  name: string;
  logoLabel: string;
  logoColor: string;
  /** Brand lockup. When set, the card shows this image instead of the letter badge. */
  logoSrc?: string;
  logoWidth?: number;
  logoHeight?: number;
  summary: string;
};

/** @deprecated Use ClientWorkCase */
export type ClientWorkCard = ClientWorkCase;

export const corporateLearningEyebrow = "CORPORATE LEARNING";

export const corporateLearningBody =
  "Practical corporate training, sales training, and our LEAP leadership programme—built around your company’s real priorities and the roles of the people in the room.";

export const corporateLearningThemes = [
  "Leadership & management",
  "Sales & customer capability",
  "Operations & execution",
] as const;

export type EventEngagementStatus = "available" | "sold-out" | "coming-soon";

export type EventEngagementCard = {
  id: string;
  status: EventEngagementStatus;
  statusLabel: string;
  category: string;
  location: string;
  date: string;
  title: string;
  summary: string;
  imageSrc: string;
};

export const eventsEngagementsEyebrow = "EVENTS";

export const eventsEngagementsIntro =
  "Training sessions, workshops, consulting visits, and business forums we have led or joined across India and the GCC.";

export const eventEngagementCards: EventEngagementCard[] = [
  {
    id: "leadership-workshop",
    status: "available",
    statusLabel: "Available",
    category: "Corporate training",
    location: "Kozhikode, India",
    date: "March 2026",
    title: "Leadership Development Workshop",
    summary:
      "A practical workshop on management priorities, decision rights, and review routines for founder-led teams.",
    imageSrc: "/images/corporate-learning.jpg",
  },
  {
    id: "performance-review",
    status: "sold-out",
    statusLabel: "Delivered",
    category: "Consulting visit",
    location: "Kozhikode, India",
    date: "January 2026",
    title: "Business Performance Review Visit",
    summary:
      "On-site review of financial, operating, and leadership indicators with clear next actions.",
    imageSrc: "/images/stages/stage-starting.jpg",
  },
  {
    id: "gcc-roundtable",
    status: "coming-soon",
    statusLabel: "Upcoming",
    category: "Business forum",
    location: "Dubai, UAE",
    date: "May 2026",
    title: "GCC Growth Leaders Roundtable",
    summary:
      "Closed-door session on regional expansion, governance, and GCC market entry for family-owned groups.",
    imageSrc: "/images/stages/stage-family.jpg",
  },
  {
    id: "strategy-intensive",
    status: "sold-out",
    statusLabel: "Delivered",
    category: "Corporate training",
    location: "Kochi, India",
    date: "November 2025",
    title: "Strategy Execution Intensive",
    summary:
      "Working session turning annual priorities into accountable plans, measures, and monthly cadence.",
    imageSrc: "/images/stages/stage-growing.jpg",
  },
];

export const clientWorkCases: ClientWorkCase[] = [
  {
    id: "amaala",
    name: "Amaala Global",
    logoLabel: "AG",
    logoColor: "#1a237e",
    logoSrc: "/images/clients/amaala-global.png",
    logoWidth: 601,
    logoHeight: 288,
    summary:
      "Management goals, meeting rhythms, reporting, and workflow practices ahead of an ERP-supported operating model.",
  },
  {
    id: "iame",
    name: "IAME",
    logoLabel: "IA",
    logoColor: "#1e2875",
    logoSrc: "/images/clients/iame.png",
    logoWidth: 776,
    logoHeight: 630,
    summary:
      "Operating systems, role clarity, and brand positioning for international engagements across an education network.",
  },
  {
    id: "edufy",
    name: "Edufy",
    logoLabel: "Ed",
    logoColor: "#263eff",
    logoSrc: "/images/clients/edufy.png",
    logoWidth: 957,
    logoHeight: 362,
    summary:
      "Brand benchmarking and identity work for an education publisher and provider of school solutions.",
  },
  {
    id: "principal-confluence",
    name: "Principal Confluence",
    logoLabel: "PC",
    logoColor: "#6b4cce",
    summary:
      "A branded event concept bringing together school principals and education decision-makers across Kerala.",
  },
];

export type StageCard = {
  id: string;
  stageLabel: string;
  title: string;
  summary: string;
  cta: string;
  href: Route;
  imageSrc: string;
  imageAlt: string;
};

export const businessStages: StageCard[] = [
  {
    id: "starting",
    stageLabel: "01",
    title: "New Ventures",
    summary: "Commercial case, feasibility, DPRs, and launch roadmaps.",
    cta: "Business planning",
    href: "/services",
    imageSrc: "/images/stages/stage-starting.jpg",
    imageAlt:
      "Professional reviewing business plans and financial assumptions at a desk.",
  },
  {
    id: "growing",
    stageLabel: "02",
    title: "Growing Companies",
    summary: "Performance diagnosis, expansion options, and priorities.",
    cta: "Growth advisory",
    href: "/services",
    imageSrc: "/images/stages/stage-growing.jpg",
    imageAlt:
      "Business leader reviewing growth metrics and performance charts.",
  },
  {
    id: "family",
    stageLabel: "03",
    title: "Family Enterprises",
    summary: "Governance, decision rights, and succession readiness.",
    cta: "Family business advisory",
    href: "/services",
    imageSrc: "/images/stages/stage-family.jpg",
    imageAlt:
      "Multi-generation family business team collaborating in their workplace.",
  },
  {
    id: "transactions",
    stageLabel: "04",
    title: "Transactions & Change",
    summary: "Strategic assessment, business review, and deal readiness.",
    cta: "Transaction support",
    href: "/services",
    imageSrc: "/images/stages/stage-transactions-placeholder.jpg",
    imageAlt:
      "Senior leaders reviewing transaction documents during a working session.",
  },
];

export const consultingCapabilities = [
  "Corporate strategy & growth",
  "Business planning & feasibility",
  "Finance strategy & virtual CFO",
  "Operations, SOPs & systems",
  "Organisation & people advisory",
  "Sales & market development",
  "Brand & marketing strategy",
  "Family business advisory",
  "M&A & transaction support",
] as const;

export const managementTools = [
  {
    title: "Business Performance Review",
    summary:
      "Revenue, margins, cash, working capital, and operating actions assessed in one clear structure.",
  },
  {
    title: "CEO Management Dashboard",
    summary:
      "A monthly view of financial and operating indicators, risks, pending decisions, and progress.",
  },
  {
    title: "Financial Health & Cash Flow Review",
    summary:
      "Profitability, cash conversion, working capital, cost structure, and financial controls.",
  },
  {
    title: "Sales Effectiveness Review",
    summary:
      "Pipeline quality, conversion rates, lead follow-up, sales productivity, and retention.",
  },
  {
    title: "Organisation Effectiveness Review",
    summary:
      "Structure, decision rights, role clarity, management layers, and accountability.",
  },
  {
    title: "Project Feasibility & DPR",
    summary:
      "Market, technical, operating, and financial assumptions for a proposed venture or expansion.",
  },
  {
    title: "SOP & Process Maturity Review",
    summary:
      "Documentation, control points, process ownership, and day-to-day adherence.",
  },
  {
    title: "Strategic Planning & KPI Framework",
    summary:
      "Annual priorities converted into objectives, measures, owners, and review dates.",
  },
] as const;

export type EngagementStep = {
  id: string;
  number: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  featured?: boolean;
};

export const engagementApproachIntro =
  "Our engagement model takes a business from initial diagnosis to steady management action—shaped around your team’s capacity and agreed scope.";

export const engagementSteps: EngagementStep[] = [
  {
    id: "assess",
    number: "01",
    title: "Assess",
    summary: "Listen, review the numbers, and separate symptoms from root causes.",
    imageSrc: "/images/approach/approach-assess.jpg",
    imageAlt:
      "Consultant reviewing financial and operational information at a desk.",
  },
  {
    id: "diagnose",
    number: "02",
    title: "Diagnose And Design",
    summary: "Test options, model the finances, and build a 90-day priority plan.",
    imageSrc: "/images/approach/approach-diagnose.jpg",
    imageAlt:
      "Advisory team and leadership reviewing options and financial models together.",
    featured: true,
  },
  {
    id: "engage",
    number: "03",
    title: "Engage And Guide",
    summary: "Work alongside management in regular sessions to keep decisions moving.",
    imageSrc: "/images/approach/approach-engage.jpg",
    imageAlt:
      "Consultant and leadership team in a regular working session.",
  },
  {
    id: "embed",
    number: "04",
    title: "Embed And Hand Over",
    summary: "Train internal leads and set a monthly review rhythm that lasts.",
    imageSrc: "/images/approach/approach-embed.jpg",
    imageAlt:
      "Leadership team owning new management routines and review cadence.",
  },
];

export type ClientTestimonialItem = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  avatarSrc?: string;
  rating: number;
};

export const clientTestimonialsEyebrow = "CLIENT PERSPECTIVES";

export const clientTestimonialsIntro =
  "Founders and leadership teams work directly with Upstegy to turn broad goals into clear priorities and steady management habits.";

export const clientTestimonials: ClientTestimonialItem[] = [
  {
    id: "testimonial-1",
    quote:
      "“Upstegy helped us step back, pinpoint our urgent priorities, and turn them into a plan our leadership team could act on.”",
    author: "Arjun Menon",
    role: "Founder & CEO",
    company: "Northstar Ventures",
    initials: "AM",
    avatarSrc:
      "/profile_persons/worldface-spanish-guy-white-background_53876-137665.avif",
    rating: 5,
  },
  {
    id: "testimonial-2",
    quote:
      "“Their operating reviews and KPI cadence gave our managers real visibility into margins, cash flow, and weekly execution.”",
    author: "Faisal Al-Harthi",
    role: "Managing Director",
    company: "Gulf Crest Trading",
    initials: "FA",
    avatarSrc: "/profile_persons/portrait-white-man-isolated_53876-40306.avif",
    rating: 5,
  },
  {
    id: "testimonial-3",
    quote:
      "“Working with Upstegy brought clarity to our family business governance and aligned the next generation around clear roles.”",
    author: "Meera Nair",
    role: "Executive Director",
    company: "Malabar Heritage Group",
    initials: "MN",
    avatarSrc:
      "/profile_persons/closeup-young-female-professional-making-eye-contact-against-colored-background_662251-651.avif",
    rating: 5,
  },
];

export type InsightPreviewItem = {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  imageSrc: string;
  href: Route;
};

export const insightsSectionEyebrow = "INSIGHTS";

export const insightsPreviewItems: InsightPreviewItem[] = [
  {
    id: "trojan-horse-branding",
    category: "Brand & Marketing",
    readTime: "4 min read",
    title: "The Trojan Horse in Branding: Why It Still Works",
    summary:
      "A consultant’s view on positioning, entry wedges, and why clear differentiation beats noisy campaigns.",
    imageSrc: "/images/corporate-learning.jpg",
    href: "/insights",
  },
  {
    id: "mamaearth-plateau",
    category: "Strategy & Growth",
    readTime: "5 min read",
    title: "What Mamaearth’s Plateau Teaches Growing Businesses",
    summary:
      "Why rising top-line reach eventually hits distribution and margin limits without stronger fundamentals.",
    imageSrc: "/images/stages/stage-growing.jpg",
    href: "/insights",
  },
  {
    id: "kerala-healthcare",
    category: "Healthcare",
    readTime: "5 min read",
    title: "Inside Kerala’s Healthcare Gold Rush",
    summary:
      "What expansion, investor interest, and rising patient expectations mean for clinics and mid-sized hospitals.",
    imageSrc: "/images/stages/stage-family.jpg",
    href: "/insights",
  },
  {
    id: "profit-falling",
    category: "Finance & Performance",
    readTime: "4 min read",
    title: "Why Is My Business Growing While Profit Is Falling?",
    summary:
      "Spotting hidden margin leaks, working-capital strain, and pricing gaps before cash gets tight.",
    imageSrc: "/images/stages/stage-starting.jpg",
    href: "/insights",
  },
];

export type UpstegyStatItem = {
  value: string;
  label: string;
};

export const upstegyNumbersEyebrow = "TRACK RECORD";

export const upstegyNumbersBody =
  "A snapshot of our advisory track record across India and the GCC—from client revenue advised and growth benchmarks to completed strategy engagements.";

export const upstegyNumbersStats: UpstegyStatItem[] = [
  { value: "200 Cr+", label: "Client revenue" },
  { value: "+80%", label: "Year-over-year growth" },
  { value: "100+", label: "Strategic engagements" },
  { value: "5+", label: "Years of expertise" },
];

export type SectorIconName =
  | "real-estate"
  | "education"
  | "healthcare"
  | "financial"
  | "consumer"
  | "manufacturing"
  | "travel"
  | "technology"
  | "wholesale";

export type SectorCardItem = {
  id: string;
  title: string;
  summary: string;
  imageSrc: string;
  icon: SectorIconName;
};

export const sectorsWeServeEyebrow = "SECTORS WE SERVE";

export const sectorsWeServeIntro =
  "Our advice is shaped by the economics and operating realities of each sector—working with founders and leadership teams across India and the GCC.";

export const sectorsWeServe: SectorCardItem[] = [
  {
    id: "real-estate",
    title: "Real Estate and Construction",
    summary:
      "Planning and management advice shaped around the commercial and operational needs of real estate and construction businesses.",
    imageSrc: "/images/stages/stage-starting.jpg",
    icon: "real-estate",
  },
  {
    id: "education",
    title: "Education Groups and Institutions",
    summary:
      "Management advice for education organisations working through business priorities, leadership needs, and operating systems.",
    imageSrc: "/images/corporate-learning.jpg",
    icon: "education",
  },
  {
    id: "healthcare",
    title: "Healthcare and Wellness",
    summary:
      "Support for healthcare and wellness businesses as they assess priorities, growth options, and management needs.",
    imageSrc: "/images/stages/stage-family.jpg",
    icon: "healthcare",
  },
  {
    id: "financial-services",
    title: "Financial and Professional Services",
    summary:
      "Business direction, process discipline, and management reporting for NBFCs, fintech, legal, and advisory firms.",
    imageSrc: "/images/approach/approach-assess.jpg",
    icon: "financial",
  },
  {
    id: "consumer-food",
    title: "Consumer and Food Brands",
    summary:
      "Brand positioning, channel strategy, e-commerce models, and margin clarity for growing consumer brands.",
    imageSrc: "/images/approach/approach-diagnose.jpg",
    icon: "consumer",
  },
  {
    id: "manufacturing",
    title: "Manufacturers and Food Processors",
    summary:
      "SOP frameworks, inventory and working capital control, product costing, and plant-level reporting.",
    imageSrc: "/images/approach/approach-engage.jpg",
    icon: "manufacturing",
  },
  {
    id: "travel-tourism",
    title: "Travel and Tourism",
    summary:
      "Product positioning, partner distribution, package margins, and GCC source-market growth.",
    imageSrc: "/images/approach/approach-embed.jpg",
    icon: "travel",
  },
  {
    id: "technology-digital",
    title: "Technology and Digital Businesses",
    summary:
      "Go-to-market strategy, pricing structure, repeatable sales processes, and team scaling.",
    imageSrc: "/images/stages/stage-growing.jpg",
    icon: "technology",
  },
  {
    id: "wholesale-retail",
    title: "Wholesale and Retail Traders",
    summary:
      "Sales targets, stock turn, credit discipline, and practical training for department heads.",
    imageSrc: "/images/images.jpg",
    icon: "wholesale",
  },
];
