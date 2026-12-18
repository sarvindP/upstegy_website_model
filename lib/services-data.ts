export type ServiceDetailItem = {
  id: string;
  title: string;
  problemLine: string;
  overview: string;
  details: readonly string[];
  deliverables: readonly string[];
  imageSrc: string;
  ctaIntro: string;
};

export const serviceGroups: readonly ServiceDetailItem[] = [
  {
    id: "corporate-strategy",
    title: "Corporate Strategy and Growth Advisory",
    problemLine:
      "When growth stalls or expansion priorities lack a clear commercial roadmap.",
    overview:
      "Corporate strategy, business growth planning, market assessment, diversification, expansion and strategic roadmaps.",
    details: [
      "We work with founders and leadership teams to evaluate where the business competes, which segments and geographies offer durable margin, and how capital and management bandwidth should be allocated over the next one to three years.",
      "Each engagement turns broad growth ambitions into a sequenced strategic roadmap with clear milestones, resource commitments, and review checkpoints.",
    ],
    deliverables: [
      "Strategic roadmap",
      "Market & expansion assessment",
      "Annual operating plan",
      "Growth priority matrix",
    ],
    imageSrc: "/images/coroporate_strategy.jpg",
    ctaIntro: "Planning expansion or resetting strategic priorities?",
  },
  {
    id: "business-planning",
    title: "Business Planning and Project Advisory",
    problemLine:
      "When a new venture or capital project needs a bankable feasibility and commercial case.",
    overview:
      "New venture planning, feasibility studies, business plans, DPRs, financial projections and project assessment.",
    details: [
      "Before committing capital to a new facility, market entry, or diversification project, we stress-test demand assumptions, unit economics, capex phasing, and payback sensitivity.",
      "Our reports are structured for promoter decision-making as well as discussions with lenders, partners, and investors.",
    ],
    deliverables: [
      "Feasibility study",
      "Detailed Project Report (DPR)",
      "Financial projection model",
      "Project risk & sensitivity brief",
    ],
    imageSrc: "/images/business_planning.jpg",
    ctaIntro: "Evaluating a new project or venture?",
  },
  {
    id: "finance-strategy",
    title: "Finance Strategy and Performance Advisory",
    problemLine:
      "When revenue grows but cash flow, margins, and financial visibility remain tight.",
    overview:
      "Financial strategy, budgeting, management accounts review, cash flow, working capital, profitability and virtual CFO support.",
    details: [
      "We help owners move beyond historical statutory accounts to forward-looking financial control, tightening working capital cycles, unit-level margin tracking, and cash-flow forecasting.",
      "Through monthly virtual CFO reviews and structured MIS packs, leadership gets timely numbers to act on before problems compound.",
    ],
    deliverables: [
      "Annual budget & cash-flow forecast",
      "Working capital & margin review",
      "Monthly virtual CFO pack",
      "CEO financial dashboard",
    ],
    imageSrc: "/images/financia_strategy.jpg",
    ctaIntro: "Need clearer margin and cash-flow control?",
  },
  {
    id: "operations-systems",
    title: "Operations and Management Systems",
    problemLine:
      "When day-to-day execution depends too heavily on the founder instead of repeatable systems.",
    overview:
      "Operating model review, process improvement, SOP frameworks, internal controls, ERP readiness and management reporting.",
    details: [
      "We map core workflows across procurement, production, delivery, and back-office functions to remove bottlenecks, clarify handoffs, and establish practical internal controls.",
      "Our SOPs and management reporting calendars are written for your team to run consistently, and to prepare the business cleanly for ERP adoption or multi-site scale.",
    ],
    deliverables: [
      "SOP framework & process maps",
      "Internal control checklist",
      "KPI & review calendar",
      "ERP readiness brief",
    ],
    imageSrc: "/images/operation_management.jpg",
    ctaIntro: "Looking to systematise operations?",
  },
  {
    id: "organisation-people",
    title: "Organisation and People Advisory",
    problemLine:
      "When roles overlap, accountability blurs, and leadership capacity limits scale.",
    overview:
      "Organisation design, HR systems, job architecture, performance management, leadership development and succession preparation.",
    details: [
      "We align reporting structures, role charters, and KPIs with the company’s operating model so every function has clear ownership and measurable expectations.",
      "We also help build practical performance review rhythms and leadership pipelines as the organisation grows beyond its founding team.",
    ],
    deliverables: [
      "Organisation chart & role charters",
      "Performance management framework",
      "HR process handbook",
      "Leadership & succession plan",
    ],
    imageSrc: "/images/organisation_people.jpg",
    ctaIntro: "Strengthening team structure and accountability?",
  },
  {
    id: "sales-market",
    title: "Sales and Market Development",
    problemLine:
      "When sales results fluctuate without a structured pipeline or repeatable conversion process.",
    overview:
      "Sales strategy, sales process design, pipeline management, sales training, channel development and customer retention.",
    details: [
      "We examine how leads are qualified, priced, proposed, and closed, building a disciplined sales process, territory or channel plan, and weekly pipeline review cadence.",
      "Alongside system design, we work directly with commercial teams to improve conversion discipline and key-account retention.",
    ],
    deliverables: [
      "Sales playbook & process stages",
      "Pipeline & CRM tracking framework",
      "Channel & territory plan",
      "Account retention review",
    ],
    imageSrc: "/images/sales_market_development.jpg",
    ctaIntro: "Want more predictable sales conversion?",
  },
  {
    id: "brand-marketing",
    title: "Brand and Marketing Advisory",
    problemLine:
      "When marketing spend lacks clear positioning, channel focus, and measurable return.",
    overview:
      "Brand positioning, go-to-market strategy, marketing plans, channel selection, agency briefs and performance review.",
    details: [
      "We clarify how your business should be positioned against competitors, define priority customer segments, and structure a focused go-to-market plan aligned with commercial targets.",
      "Where external agencies or internal marketers execute campaigns, we help set clear briefs, budgets, and performance review metrics.",
    ],
    deliverables: [
      "Brand positioning brief",
      "Go-to-market strategy",
      "Annual marketing plan",
      "Agency brief & ROI review",
    ],
    imageSrc: "/images/brand_market.jpg",
    ctaIntro: "Aligning brand positioning with growth?",
  },
  {
    id: "family-business",
    title: "Family Business Advisory",
    problemLine:
      "When generational transition and professionalisation require clearer governance.",
    overview:
      "Family governance, professionalisation, next-generation readiness, succession planning and business continuity.",
    details: [
      "We work sensitively with promoters and next-generation family members to separate ownership governance from day-to-day management without disrupting business momentum.",
      "Engagements cover family constitutions, board and review structures, next-generation onboarding, and phased leadership transition.",
    ],
    deliverables: [
      "Family governance charter",
      "Succession & transition roadmap",
      "Next-gen readiness plan",
      "Board & management review structure",
    ],
    imageSrc: "/images/family_business.jpg",
    ctaIntro: "Navigating family governance or succession?",
  },
  {
    id: "ma-transaction",
    title: "M&A and Transaction Support",
    problemLine:
      "When an acquisition, stake sale, or partnership needs commercial and financial readiness.",
    overview:
      "Strategic assessment, transaction readiness, business review, financial information preparation and coordination with specialist advisers.",
    details: [
      "Whether preparing a business for external investment, evaluating an acquisition target, or structuring a strategic joint venture, we help owners get the commercial narrative and numbers transaction-ready.",
      "We coordinate closely with legal, tax, and statutory valuation specialists so the promoter has one coherent commercial view throughout the transaction.",
    ],
    deliverables: [
      "Transaction readiness review",
      "Information memorandum inputs",
      "Commercial & financial dataroom pack",
      "Specialist adviser coordination",
    ],
    imageSrc: "/images/m&a_transaction.jpg",
    ctaIntro: "Preparing for a transaction or partnership?",
  },
];

export function getServiceById(slug: string): ServiceDetailItem | undefined {
  return serviceGroups.find((item) => item.id === slug);
}
