/**
 * Central business and site settings. Replace placeholder values before launch.
 */

export type ValueProp = {
  id: string;
  question: string;
  directAnswer: string;
  detail: string;
};

export type ServiceItem = {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type SocialLink = {
  label: string;
  href: string;
  /** Used with react-icons — e.g. facebook, instagram */
  icon: "facebook" | "instagram" | "linkedin";
};

export type HeroImageConfig = {
  /** Local path under `public/` or approved remote URL */
  src: string;
  alt: string;
};

export type HeroVideoConfig = {
  /** Local path under `public/` */
  src: string;
  /** Shown before playback and when prefers-reduced-motion */
  poster: string;
};

const defaultSiteUrl = "https://upstegy.com";

export const siteConfig = {
  businessName: "Upstegy",
  /** Default browser / SEO title on the home page. */
  defaultMetadataTitle: "Upstegy | Business Consulting in India & GCC",
  /** Lowercase wordmark text in the header (independent of legal name). */
  wordmark: "upstegy",
  legalName: "Upstegy Consulting LLP",
  tagline: "Real Plans. Real Strategy.",
  shortDescription:
    "Upstegy is a boutique business and management consulting firm in Calicut, Kerala, advising businesses across India and the GCC on strategy, finance, operations, and growth.",
  longDescription:
    "Based in Calicut, Kerala, we work with founders, business owners, and leadership teams across India and the GCC—turning hard business questions into clear priorities, workable plans, and steady execution.",

  locale: "en-US",
  defaultLocale: "en",

  contact: {
    email: "consult@upstegy.com",
    phone: "+91 9895011177",
    formAction: (process.env.NEXT_PUBLIC_CONTACT_FORM_ACTION ?? "").trim(),
    formMethod: "POST" as const,
  },

  serviceArea:
    "Calicut (Kozhikode), Kerala, India; India nationwide; GCC; remote and hybrid engagements",
  isLocalBusiness: false,
  address: {
    street: "",
    city: "Kozhikode",
    region: "Kerala",
    postalCode: "",
    country: "IN",
  },

  /**
   * Footer Contact column + header — add URLs to enable links (icons always show in footer).
   * Example: { label: "LinkedIn", href: "https://linkedin.com/company/…", icon: "linkedin" }
   */
  social: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/pages/Upstegy%20Consulting%20LLP/715644534964416/?locale=el_GR",
      icon: "facebook",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/upstegy/",
      icon: "instagram",
    },
  ] as SocialLink[],

  /** Warm gold accent navigation item — update route when Prive page exists. */
  accentNavLink: {
    label: "Prive",
    href: "/contact" as const,
  },

  headerCta: {
    label: "Contact Us",
    href: "/contact" as const,
  },

  heroImage: {
    src: "/images/hero-team-placeholder.jpg",
    alt: "Consulting team in a strategy working session",
  } satisfies HeroImageConfig,

  heroVideo: {
    src: "/videos/hero-background.mp4",
    poster: "/images/hero-team-placeholder.jpg",
  } satisfies HeroVideoConfig,

  hero: {
    eyebrow: "BUSINESS CONSULTING · INDIA & GCC",
    headline: {
      lineOne: "Business and management",
      lineTwo: "consulting for decisions",
      lineThreeLead: "that shape",
      lineThreeEmphasis: "your company.",
    },
    supporting:
      "Upstegy is a boutique consulting firm in Calicut, Kerala. We work with founders across India and the GCC to fix unclear priorities, slowing sales, thinning margins, and outgrown systems.",
    primaryCta: {
      label: "Book a strategy call",
      href: "/book-a-strategy-call",
    },
    secondaryCta: {
      label: "View our services",
      href: "/services",
    },
  },

  home: {
    heroTitle: "Business and management consulting for decisions that shape your company.",
    heroDirectAnswer:
      "We help leadership teams in Kerala, India, and the GCC align strategy, plans, and execution.",
    heroSupporting:
      "Based in Calicut, with hybrid and remote delivery when it fits your operating context.",
    servicesPreviewAnswer:
      "Strategy, planning, market insight, people clarity, digital operations, and execution rhythm.",
    servicesPreviewDetail:
      "Each engagement is scoped in advance so expectations stay clear.",
    faqPreviewAnswer:
      "These answers match the full FAQ page and structured data on the site.",
    benefitsQuestion: "How do we help you reach your goals?",
    benefitsDirectAnswer:
      "We translate management priorities into scoped work, clear milestones, and accountable follow-through.",
  },

  valueProps: [
    {
      id: "value-prop-one",
      question: "How do you turn strategy into action?",
      directAnswer:
        "We define priorities, owners, and rhythms your team can run — not shelf-ware slideware.",
      detail:
        "Typical outputs include roadmaps, KPI frameworks, and operating cadences aligned to your stage.",
    },
    {
      id: "value-prop-two",
      question: "Can you work with family-owned businesses?",
      directAnswer:
        "Yes — governance, professional management, and succession are core parts of our practice.",
      detail:
        "We balance family dynamics with performance, clarity of roles, and decision rights.",
    },
    {
      id: "value-prop-three",
      question: "Do you advise on transactions and growth moves?",
      directAnswer:
        "We support readiness reviews, diligence preparation, and integration planning where needed.",
      detail:
        "Engagements stay focused on facts you can verify and decisions you can defend.",
    },
  ] satisfies ValueProp[],

  services: [
    {
      id: "business-strategy",
      title: "Corporate strategy & growth",
      summary:
        "Deciding where to compete, which growth bets deserve capital, and what comes first.",
      bullets: [
        "Strategic reviews and annual operating plans",
        "Market, competitor, and expansion assessments (India & GCC)",
        "90-day priority plans with clear KPIs and owners",
      ],
    },
    {
      id: "business-planning-feasibility",
      title: "Business planning & feasibility",
      summary:
        "Testing whether a new venture, project, or expansion makes commercial and financial sense.",
      bullets: [
        "Market feasibility and commercial assumptions",
        "Detailed Project Reports (DPRs) and financial models",
        "Launch roadmaps for lenders, boards, or investors",
      ],
    },
    {
      id: "finance-strategy",
      title: "Finance strategy & virtual CFO",
      summary:
        "Giving owners a clear view of margins, cash flow, and working capital—not just historical accounts.",
      bullets: [
        "Budgeting, rolling forecasts, and cash-cycle reviews",
        "Product, customer, and channel margin analysis",
        "Monthly virtual CFO reviews and management packs",
      ],
    },
    {
      id: "operations-systems",
      title: "Operations, SOPs & systems",
      summary:
        "Making sure daily work runs on clear processes and ownership rather than constant founder intervention.",
      bullets: [
        "Core workflow mapping and SOP frameworks",
        "Approval matrices and management review calendars",
        "ERP and digital workflow readiness briefs",
      ],
    },
    {
      id: "organisation-people",
      title: "Organisation & people advisory",
      summary:
        "Fitting your structure, reporting lines, and performance systems to the size of your business.",
      bullets: [
        "Organisation charts, role clarity, and decision rights",
        "Performance appraisal and role-based KPI systems",
        "HR policy frameworks and leadership succession",
      ],
    },
    {
      id: "sales-market-development",
      title: "Sales & market development",
      summary:
        "Building repeatable pipeline discipline, conversion habits, and sales team capability.",
      bullets: [
        "Sales playbooks and pipeline stage definitions",
        "Territory, channel, and account management plans",
        "Practical sales training built around your offer",
      ],
    },
    {
      id: "brand-marketing",
      title: "Brand & marketing strategy",
      summary:
        "Settling positioning and audience priorities before committing marketing spend or briefing agencies.",
      bullets: [
        "Brand positioning and category benchmarking",
        "Go-to-market roadmaps and annual marketing plans",
        "Clear agency briefs and output scorecards",
      ],
    },
    {
      id: "family-business-advisory",
      title: "Family business advisory",
      summary:
        "Separating ownership, family roles, and day-to-day management so the business stays built to last.",
      bullets: [
        "Family governance and decision-rights frameworks",
        "Professional management and reporting routines",
        "Next-generation readiness and succession roadmaps",
      ],
    },
    {
      id: "mergers-acquisitions",
      title: "M&A & transaction support",
      summary:
        "Strategic preparation and business information readiness ahead of a sale, acquisition, or investment.",
      bullets: [
        "Acquisition rationale and target screening criteria",
        "Sell-side and investor readiness reviews",
        "Post-deal integration plans with specialist coordination",
      ],
    },
  ] satisfies ServiceItem[],

  faq: [
    {
      question:
        "How does strategy advisory differ from preparing an annual business plan?",
      answer:
        "An annual plan sets targets and budgets for the year. Strategy advisory decides which markets, customers and offers those targets should rest on, and what the company will stop doing. The annual plan is then written from the strategy.",
    },
    {
      question:
        "Can Upstegy assess entry into a GCC market for an Indian company, or the reverse?",
      answer:
        "Yes. The assessment covers demand, competitors, pricing, entry model, investment and operating requirements. Licensing, company formation and tax structuring are handled by qualified local advisers, and we coordinate with them.",
    },
    {
      question: "How long does a strategy engagement take?",
      answer:
        "The duration depends on the scope and on how quickly information is available. The proposal states the timeline and the review points before work begins.",
    },
    {
      question: "What information do you need at the start?",
      answer:
        "Usually the last three years of financial statements, current management reports, sales data, an organisation chart and access to the leaders who will own the plan. The first call confirms the exact list.",
    },
    {
      question: "Does Upstegy implement the strategy?",
      answer:
        "Upstegy advises management, defines responsibilities and reviews progress against the plan. The client's team and appointed providers remain responsible for delivery.",
    },
  ] satisfies FaqItem[],

  about: {
    missionHeading: "What is Upstegy’s focus?",
    missionLead:
      "We help founders and leadership teams turn tough business questions into clear priorities and workable plans—grounded in how your company actually runs.",
    missionBody:
      "Every engagement blends commercial judgement, financial discipline, and practical operating routines, without adding unnecessary bureaucracy.",
    values: [
      {
        title: "Clear Priorities",
        description:
          "We separate root causes from symptoms so leadership teams agree on what matters first.",
      },
      {
        title: "Structured Engagements",
        description:
          "Every project starts with a written scope, clear milestones, and defined deliverables.",
      },
      {
        title: "Lasting Capability",
        description:
          "We build dashboards, SOPs, and review rhythms your own managers can run independently.",
      },
    ],
    audienceHeading: "Who does Upstegy advise?",
    audienceLead:
      "Founders, business owners, and leadership teams across India and the GCC—from new ventures to established SMEs and family-owned groups.",
    audienceBody:
      "We are most helpful when leadership needs to align around a major decision: launching a venture, fixing margins, building systems, or planning succession.",
  },

  proofBlock: {
    question: "How do engagements work?",
    directAnswer:
      "Every project starts with agreed scope, deliverables, and cadence — documented before deep work begins.",
    items: [
      "Discovery call to confirm fit and objectives",
      "Written scope with milestones and roles",
      "Working sessions plus concise management-ready outputs",
    ],
  },
} as const;

export function isOwnerPlaceholder(value: string): boolean {
  return value.includes("[Owner:");
}

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) {
    return fromEnv.replace(/\/$/, "");
  }
  return defaultSiteUrl;
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized === "/" ? "" : normalized}`;
}