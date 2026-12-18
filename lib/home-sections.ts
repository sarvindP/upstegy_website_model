import type { Route } from "next";

export const brandStatementEyebrow = "OUR FOCUS";

export type ClientWorkCase = {
  id: string;
  name: string;
  category: string;
  logoLabel: string;
  logoColor: string;
  /** Brand lockup. When set, the card shows this image instead of the letter badge. */
  logoSrc?: string;
  logoWidth?: number;
  logoHeight?: number;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: "object-center" | "object-top" | "object-bottom";
  href?: Route;
  summary: string;
  problem: string;
  work: string;
  outcome: string;
};

export type HomeServiceGroup = {
  id: string;
  title: string;
  summary: string;
  links: readonly { label: string; href: Route }[];
};

export const homeServiceGroups: readonly HomeServiceGroup[] = [
  {
    id: "strategy-growth",
    title: "Strategy, Planning & Growth",
    summary:
      "When growth stalls or expansion capital needs a clear commercial case, we set market priorities, test feasibility, and build 90-day operating plans.",
    links: [
      { label: "Corporate strategy & growth", href: "/services#corporate-strategy" as Route },
      { label: "Business planning & feasibility", href: "/services#business-planning" as Route },
    ],
  },
  {
    id: "finance-performance",
    title: "Finance & Performance",
    summary:
      "When revenue grows while margins or cash feel tight, we tighten working capital, unit profitability, budgeting, and monthly virtual CFO reporting.",
    links: [
      { label: "Finance strategy & virtual CFO", href: "/services#finance-strategy" as Route },
      { label: "Management tools & reviews", href: "/services#tools" as Route },
    ],
  },
  {
    id: "operations-people",
    title: "Operations, People & Sales",
    summary:
      "When daily execution depends too heavily on the founder, we build SOPs, role clarity, KPIs, and repeatable sales and brand systems.",
    links: [
      { label: "Operations & management systems", href: "/services#operations-systems" as Route },
      { label: "Organisation, people & sales", href: "/services#organisation-people" as Route },
    ],
  },
  {
    id: "family-transactions",
    title: "Family Business & Transactions",
    summary:
      "When generational transition or a major deal is on the table, we structure governance, succession, and commercial transaction readiness.",
    links: [
      { label: "Family business advisory", href: "/services#family-business" as Route },
      { label: "M&A & transaction support", href: "/services#ma-transaction" as Route },
    ],
  },
];

export type StrategyCallStep = {
  step: string;
  title: string;
  description: string;
};

export const strategyCallSteps: readonly StrategyCallStep[] = [
  {
    step: "01",
    title: "What to bring",
    description:
      "The core decision on your desk (whether stalled growth, margin pressure, or operating bottlenecks), along with recent financial and management figures if available.",
  },
  {
    step: "02",
    title: "What we discuss",
    description:
      "We separate root causes from symptoms, review commercial and operational constraints, and test whether advisory, a diagnostic review, or internal action fits best.",
  },
  {
    step: "03",
    title: "What happens afterward",
    description:
      "If there is a clear fit, we send a written proposal with defined scope, deliverables, timeline, and fees, or give you candid direction with no obligation.",
  },
];

/** @deprecated Use ClientWorkCase */
export type ClientWorkCard = ClientWorkCase;

export const corporateLearningEyebrow = "CORPORATE LEARNING";

export const corporateLearningBody =
  "Practical corporate training, sales training, and our LEAP leadership programme, built around your company’s real priorities and the roles of the people in the room.";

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
    imageSrc: "/images/dd90d029-2883-4353-9544-8889b71d30bc.JPG",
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
    imageSrc: "/images/0ac98a57-b984-42a6-94b5-a4b319193139.JPG",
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
    imageSrc: "/images/IMG_5939.JPG",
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
    imageSrc: "/images/PHOTO-2025-12-17-17-22-16.jpg",
  },
];

export const clientWorkCases: ClientWorkCase[] = [
  {
    id: "amaala",
    name: "Amaala Global",
    category: "Operations & Management Systems",
    logoLabel: "AG",
    logoColor: "#1a237e",
    logoSrc: "/images/clients/amaala-global.png",
    logoWidth: 601,
    logoHeight: 288,
    imageSrc: "/images/transport_amaala.webp",
    imageAlt: "Amaala Global management systems and ERP-readiness advisory",
    imagePosition: "object-center",
    href: "/case-studies/amaala-global",
    summary:
      "Management goals, meeting rhythms, reporting, and workflow practices ahead of an ERP-supported operating model.",
    problem:
      "Department workflows and reporting routines lacked consistency ahead of an ERP transition.",
    work:
      "Defined leadership goal-setting, structured weekly/monthly meeting calendars, reporting packs, and ERP requirements.",
    outcome:
      "Delivered an ERP-ready operating model with clear management review cadences.",
  },
  {
    id: "iame",
    name: "IAME",
    category: "Operating Systems & Positioning",
    logoLabel: "IA",
    logoColor: "#1e2875",
    logoSrc: "/images/clients/iame.png",
    logoWidth: 776,
    logoHeight: 630,
    imageSrc: "/images/organisation_people.jpg",
    imageAlt: "IAME education network operating systems and organisation advisory",
    imagePosition: "object-center",
    href: "/case-studies/iame",
    summary:
      "Operating systems, role clarity, and brand positioning for international engagements across an education network.",
    problem:
      "Expanding member institutions needed clearer internal ownership and cohesive international positioning.",
    work:
      "Built network-wide operating and HR frameworks, role-clarity structures, and institutional positioning priorities.",
    outcome:
      "Aligned member teams around accountable roles and an international engagement identity.",
  },
  {
    id: "edufy",
    name: "Edufy",
    category: "Brand Benchmarking & Identity",
    logoLabel: "Ed",
    logoColor: "#263eff",
    logoSrc: "/images/clients/edufy.png",
    logoWidth: 957,
    logoHeight: 362,
    imageSrc: "/images/brand_market.jpg",
    imageAlt: "Edufy education publishing brand benchmarking and identity",
    imagePosition: "object-center",
    href: "/case-studies/edufy",
    summary:
      "Brand benchmarking and identity work for an education publisher and provider of school solutions.",
    problem:
      "Publishing and school-solutions offerings needed sharper differentiation for school decision-makers.",
    work:
      "Conducted category benchmarking and restructured brand architecture and portfolio messaging.",
    outcome:
      "Strengthened brand identity and unified market positioning across both product lines.",
  },
  {
    id: "principal-confluence",
    name: "Principal Confluence",
    category: "Event Concept & Architecture",
    logoLabel: "PC",
    logoColor: "#6b4cce",
    imageSrc: "/images/corporate_learning.jpg",
    imageAlt: "Principal Confluence branded event for school leaders in Kerala",
    imagePosition: "object-center",
    href: "/case-studies/principal-confluence",
    summary:
      "A branded event concept bringing together school principals and education decision-makers across Kerala.",
    problem:
      "School principals lacked a dedicated leadership forum addressing institutional management priorities.",
    work:
      "Shaped the event positioning, audience curation model, and programme architecture.",
    outcome:
      "Established a repeatable branded forum convening school heads across Kerala.",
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
    title: "Starting a new business",
    summary:
      "A sound business plan gives a new venture a clear commercial basis. Upstegy supports founders with market assessment, business model development, feasibility analysis, financial projections, project reports and strategic roadmaps for launch and early growth.",
    cta: "Business planning",
    href: "/services",
    imageSrc: "/images/business_planning.jpg",
    imageAlt:
      "Professional reviewing business plans and financial assumptions at a desk.",
  },
  {
    id: "growing",
    stageLabel: "02",
    title: "Growing and established businesses",
    summary:
      "Growth places new demands on finance, people and operating systems. We work with owners and management teams to review performance, assess expansion options, strengthen management processes and set priorities for the next stage of the business.",
    cta: "Growth & operations",
    href: "/services",
    imageSrc: "/images/sales_market_development.jpg",
    imageAlt:
      "Business leader reviewing growth metrics and performance charts.",
  },
  {
    id: "family",
    stageLabel: "03",
    title: "Family-owned businesses",
    summary:
      "Family enterprises carry ownership responsibilities alongside commercial decisions. Upstegy advises family business owners and successors on governance, role clarity, professional management, succession preparation and business continuity.",
    cta: "Family business advisory",
    href: "/services",
    imageSrc: "/images/family_business.jpg",
    imageAlt:
      "Multi-generation family business team collaborating in their workplace.",
  },
  {
    id: "transactions",
    stageLabel: "04",
    title: "Transactions and strategic change",
    summary:
      "Major investments, acquisitions, mergers, divestments and restructuring decisions require sound preparation. Upstegy can support strategic assessment, business review, financial analysis, transaction readiness and coordination with legal, tax and financial specialists.",
    cta: "M&A & transaction support",
    href: "/services",
    imageSrc: "/images/m&a_transaction.jpg",
    imageAlt:
      "Senior leaders reviewing transaction documents during a working session.",
  },
];

export type ConsultingCapabilityItem = {
  title: string;
  description: string;
  href: string;
};

export const consultingCapabilities: ConsultingCapabilityItem[] = [
  {
    title: "Corporate strategy and growth advisory",
    description:
      "Where the company should compete and how it should grow. We establish market position, evaluate growth options and convert the preferred choice into priorities, measures and management accountability.",
    href: "/services#corporate-strategy",
  },
  {
    title: "Business planning and project advisory",
    description:
      "Whether a venture, project or expansion makes commercial and financial sense. We build the case through market analysis, operating assumptions, financial projections and project reports.",
    href: "/services#business-planning",
  },
  {
    title: "Finance strategy and performance advisory",
    description:
      "How the company plans, allocates and monitors its money. The work covers financial planning, profitability and cash flow review, financial models, management reporting and virtual CFO support.",
    href: "/services#finance-strategy",
  },
  {
    title: "Operations and management systems",
    description:
      "How work is organised, controlled and measured. We review workflows and establish SOP frameworks, control points and management review routines.",
    href: "/services#operations-systems",
  },
  {
    title: "Organisation and people advisory",
    description:
      "How the company is structured and led. We design organisation structures, role architecture, performance management and the leadership responsibilities that match the size and ambition of the business.",
    href: "/services#organisation-people",
  },
  {
    title: "Sales and market development",
    description:
      "How the company wins and keeps customers. We bring discipline to pipeline, conversion, channels and sales management, and build the capability of the sales team.",
    href: "/services#sales-market",
  },
  {
    title: "Brand and marketing strategy",
    description:
      "How the company positions itself in its market. We define positioning, customer segments and go-to-market priorities, and set the expectations against which internal teams and agencies are briefed and reviewed.",
    href: "/services#brand-marketing",
  },
  {
    title: "Family business advisory",
    description:
      "How ownership, family and management fit together. We address governance, professionalisation, successor readiness and continuity in promoter-led and multi-generation companies.",
    href: "/services#family-business",
  },
  {
    title: "M&A and transaction advisory support",
    description:
      "How a company prepares for an acquisition, a sale or an investment. We provide strategic assessment, information review and coordination with specialist advisers.",
    href: "/services#ma-transaction",
  },
];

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
  "Our engagement model takes a business from initial diagnosis to steady management action, shaped around your team’s capacity and agreed scope.";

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
    imageSrc: "/images/PHOTO-2025-12-17-17-22-22.jpg",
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
  bgImageSrc?: string;
  rating: number;
};

export const clientTestimonialsEyebrow = "TESTIMONIALS";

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
    bgImageSrc: "/images/brand_market.jpg",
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
    bgImageSrc: "/images/coroporate_strategy.jpg",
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
    bgImageSrc: "/images/family_business.jpg",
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
    imageSrc: "/images/brand_market.jpg",
    href: "/insights",
  },
  {
    id: "mamaearth-plateau",
    category: "Strategy & Growth",
    readTime: "5 min read",
    title: "What Mamaearth’s Plateau Teaches Growing Businesses",
    summary:
      "Why rising top-line reach eventually hits distribution and margin limits without stronger fundamentals.",
    imageSrc: "/images/coroporate_strategy.jpg",
    href: "/insights",
  },
  {
    id: "kerala-healthcare",
    category: "Healthcare",
    readTime: "5 min read",
    title: "Inside Kerala’s Healthcare Gold Rush",
    summary:
      "What expansion, investor interest, and rising patient expectations mean for clinics and mid-sized hospitals.",
    imageSrc: "/images/7eb95293-378a-48fc-9b3c-e0b6cf95aa22.JPG",
    href: "/insights",
  },
  {
    id: "profit-falling",
    category: "Finance & Performance",
    readTime: "4 min read",
    title: "Why Is My Business Growing While Profit Is Falling?",
    summary:
      "Spotting hidden margin leaks, working-capital strain, and pricing gaps before cash gets tight.",
    imageSrc: "/images/financia_strategy.jpg",
    href: "/insights",
  },
];

export type UpstegyStatItem = {
  value: string;
  label: string;
};

export const upstegyNumbersEyebrow = "TRACK RECORD";

export const upstegyNumbersBody =
  "A snapshot of our consulting experience, business engagements and advisory track record across India and the GCC.";

export const upstegyNumbersStats: UpstegyStatItem[] = [
  { value: "₹200 Cr+", label: "Client revenue advised" },
  { value: "80%", label: "Year-on-year growth" },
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

export const sectorsWeServeEyebrow = "SECTORS";

export const sectorsWeServeIntro =
  "Our advice is shaped by the economics and operating realities of each sector, working with founders and leadership teams across India and the GCC.";

export const sectorsWeServe: SectorCardItem[] = [
  {
    id: "real-estate",
    title: "Real Estate and Construction",
    summary:
      "Planning and management advice shaped around the commercial and operational needs of real estate and construction businesses.",
    imageSrc: "/images/sectors_we_serve_image/real_estate_construction.jpg",
    icon: "real-estate",
  },
  {
    id: "education",
    title: "Education Groups and Institutions",
    summary:
      "Management advice for education organisations working through business priorities, leadership needs, and operating systems.",
    imageSrc: "/images/sectors_we_serve_image/education_groups.jpg",
    icon: "education",
  },
  {
    id: "healthcare",
    title: "Healthcare and Wellness",
    summary:
      "Support for healthcare and wellness businesses as they assess priorities, growth options, and management needs.",
    imageSrc: "/images/sectors_we_serve_image/healthcare_wellness.jpg",
    icon: "healthcare",
  },
  {
    id: "financial-services",
    title: "Financial and Professional Services",
    summary:
      "Business direction, process discipline, and management reporting for NBFCs, fintech, legal, and advisory firms.",
    imageSrc:
      "/images/sectors_we_serve_image/financial_professional_services.jpg",
    icon: "financial",
  },
  {
    id: "consumer-food",
    title: "Consumer and Food Brands",
    summary:
      "Brand positioning, channel strategy, e-commerce models, and margin clarity for growing consumer brands.",
    imageSrc: "/images/sectors_we_serve_image/consumer_food_brands.jpg",
    icon: "consumer",
  },
  {
    id: "manufacturing",
    title: "Manufacturers and Food Processors",
    summary:
      "SOP frameworks, inventory and working capital control, product costing, and plant-level reporting.",
    imageSrc: "/images/sectors_we_serve_image/manufactur.jpg",
    icon: "manufacturing",
  },
  {
    id: "travel-tourism",
    title: "Travel and Tourism",
    summary:
      "Product positioning, partner distribution, package margins, and GCC source-market growth.",
    imageSrc: "/images/sectors_we_serve_image/traveL_tourism.jpg",
    icon: "travel",
  },
  {
    id: "technology-digital",
    title: "Technology and Digital Businesses",
    summary:
      "Go-to-market strategy, pricing structure, repeatable sales processes, and team scaling.",
    imageSrc:
      "/images/sectors_we_serve_image/technology&digital_businesses.jpg",
    icon: "technology",
  },
  {
    id: "wholesale-retail",
    title: "Wholesale and Retail Traders",
    summary:
      "Sales targets, stock turn, credit discipline, and practical training for department heads.",
    imageSrc: "/images/sectors_we_serve_image/wholesale_retail_traders.jpg",
    icon: "wholesale",
  },
];
