export type CaseStudyItem = {
  id: string;
  client: string;
  seoTitle: string;
  metaDescription: string;
  headline: string;
  sector: string;
  engagement: string;
  location: string;
  timeline: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition: "object-center" | "object-top" | "object-bottom";
  logoSrc?: string;
  logoWidth?: number;
  logoHeight?: number;
  summary: string;
  situation: string;
  role: string;
  workCompleted: string;
  deliverables: readonly string[];
  relatedServices: readonly string[];
  relatedEvent?: { label: string; href: string };
};

export const caseStudies: readonly CaseStudyItem[] = [
  {
    id: "juza-foods",
    client: "Juza Foods",
    seoTitle: "Juza Foods: From WhatsApp Sales to an E-commerce Brand",
    metaDescription:
      "How Upstegy advised an organic baby food brand as it moved from a locally run, WhatsApp-based sales model to a structured e-commerce business serving customers worldwide.",
    headline:
      "Juza Foods: building an e-commerce brand from a local sales model",
    sector: "Consumer and food",
    engagement: "E-commerce model and brand positioning",
    location: "India & International",
    timeline: "Advisory Engagement",
    imageSrc: "/images/sales_market_development.jpg",
    imageAlt:
      "Temporary visual representing Juza Foods e-commerce and market development advisory",
    imagePosition: "object-center",
    logoSrc: "/images/clients/juza-logo.avif",
    logoWidth: 400,
    logoHeight: 160,
    summary:
      "The organic baby food brand sold through WhatsApp, with orders and follow-up handled manually. Upstegy supported a more structured e-commerce model and brand positioning.",
    situation:
      "Juza Foods makes organic baby food. The business began with products designed locally and sold through WhatsApp, with orders and follow-up handled manually as demand grew beyond its initial customer base.",
    role: "Upstegy advised the brand on product and brand positioning, its transition to a structured e-commerce business model, channel strategy, customer acquisition, and operating requirements for serving broader markets.",
    workCompleted:
      "Mapped the shift from manual WhatsApp order handling to a structured e-commerce model, defined brand positioning for parents, and outlined the commercial and operating routes needed to serve customers beyond the original market, including international buyers.",
    deliverables: [
      "Brand and product positioning framework",
      "E-commerce business model and channel roadmap",
      "Customer acquisition and retention structure",
      "Operating requirements for domestic and cross-border fulfilment",
    ],
    relatedServices: [
      "Sales and market development",
      "Brand and marketing strategy",
      "Corporate strategy and growth advisory",
    ],
  },
  {
    id: "amaala-global",
    client: "Amaala Global",
    seoTitle: "Amaala Global: Building a Management Rhythm",
    metaDescription:
      "How Upstegy helped an organisation set goals, structure its meetings and reporting, and review its workflows ahead of a move to a more suitable ERP-supported operating model.",
    headline:
      "Amaala Global: a management rhythm and a better-suited operating model",
    sector: "Operations and systems",
    engagement: "Management rhythm and ERP requirements",
    location: "India & GCC",
    timeline: "Advisory Engagement",
    imageSrc: "/images/operation_management.jpg",
    imageAlt:
      "Temporary visual representing Amaala Global management systems and ERP-readiness advisory",
    imagePosition: "object-center",
    logoSrc: "/images/clients/amaala-global.png",
    logoWidth: 601,
    logoHeight: 288,
    summary:
      "Amaala Global needed clearer routines for goals, meetings, reporting and workflows. Upstegy supported management-system improvements and ERP-readiness planning.",
    situation:
      "Amaala Global needed clearer management routines across departments so leadership could track execution consistently and prepare its workflows for a more suitable ERP-supported operating model.",
    role: "Upstegy advised leadership on goal setting, management meeting structure, reporting practices, workflow design, and ERP platform requirements. The ERP platform itself was selected and implemented by the client and its technology provider.",
    workCompleted:
      "Established a structured goal framework, designed a recurring management meeting calendar and reporting pack, and reviewed core operational workflows to specify requirements for an ERP platform better suited to how the organisation works.",
    deliverables: [
      "Leadership goal-setting framework",
      "Structured management meeting calendar",
      "Management reporting pack templates",
      "Core workflow review and ERP requirements brief",
    ],
    relatedServices: [
      "Operations, SOPs and management systems",
      "Corporate strategy and growth advisory",
    ],
  },
  {
    id: "iame",
    client: "IAME",
    seoTitle: "IAME: Systems and Positioning for an Education Network",
    metaDescription:
      "How Upstegy worked on operating systems, role clarity and brand positioning with an education network active in international educational engagements.",
    headline: "IAME: operational clarity and positioning for an education network",
    sector: "Education",
    engagement: "Operating systems and institutional positioning",
    location: "Kerala & International",
    timeline: "Advisory Engagement",
    imageSrc: "/images/organisation_people.jpg",
    imageAlt:
      "Temporary visual representing IAME education network operating systems and organisation advisory",
    imagePosition: "object-center",
    logoSrc: "/images/clients/iame.png",
    logoWidth: 776,
    logoHeight: 630,
    summary:
      "Upstegy supported clearer operating systems across an education network, alongside institutional brand positioning.",
    situation:
      "An expanding education network needed stronger operational efficiency, clearer internal role accountability across member institutions, and cohesive positioning that reflected its international educational engagements.",
    role: "Upstegy led workstreams across operating and HR systems, role clarity, process frameworks, and institutional brand positioning and communication priorities.",
    workCompleted:
      "Designed network-wide operating systems and role structures to clarify ownership across teams, and aligned IAME's brand positioning so its international educational engagements were presented as a core part of its identity.",
    deliverables: [
      "Operating systems and process frameworks",
      "Organisation and role-clarity structure",
      "Institutional brand positioning and communication priorities",
      "International engagement identity alignment",
    ],
    relatedServices: [
      "Operations, SOPs and management systems",
      "Organisation and people advisory",
      "Brand and marketing strategy",
    ],
  },
  {
    id: "edufy",
    client: "Edufy",
    seoTitle: "Edufy: Brand Benchmarking for an Education Publisher",
    metaDescription:
      "How Upstegy benchmarked and strengthened the brand identity of an education publisher that also provides solutions to schools.",
    headline:
      "Edufy: benchmarking and strengthening a brand in education publishing",
    sector: "Education and publishing",
    engagement: "Brand benchmarking and identity",
    location: "Kerala, India",
    timeline: "Advisory Engagement",
    imageSrc: "/images/brand_market.jpg",
    imageAlt:
      "Temporary visual representing Edufy education publishing brand benchmarking",
    imagePosition: "object-center",
    logoSrc: "/images/clients/edufy.png",
    logoWidth: 957,
    logoHeight: 362,
    summary:
      "Upstegy benchmarked Edufy’s brand identity and supported clearer positioning for the education publisher and school-solutions provider.",
    situation:
      "Edufy publishes educational content and provides solutions to schools, and needed a clearer market position across both its publishing range and its school solutions offering.",
    role: "Upstegy conducted category benchmarking and advised on brand architecture, audience definition, portfolio communication, and competitive differentiation.",
    workCompleted:
      "Benchmarked Edufy against peers in education publishing and school solutions, clarified how the portfolio is communicated to school decision-makers, and strengthened its brand identity across both lines of work.",
    deliverables: [
      "Category and competitor brand benchmarking",
      "Brand architecture and audience definition",
      "Portfolio communication framework",
      "Strengthened publisher and school-solutions identity",
    ],
    relatedServices: ["Brand and marketing strategy"],
  },
  {
    id: "principal-confluence",
    client: "Principal Confluence",
    seoTitle: "Principal Confluence: A Branded Event for School Leaders",
    metaDescription:
      "How Upstegy developed Principal Confluence, a branded event bringing together school principals and education decision-makers in Kerala.",
    headline:
      "Principal Confluence: a branded event for school leaders in Kerala",
    sector: "Education and events",
    engagement: "Event concept and architecture",
    location: "Kerala, India",
    timeline: "Advisory Engagement",
    imageSrc: "/images/corporate_learning.jpg",
    imageAlt:
      "Temporary visual representing Principal Confluence branded event for school leaders",
    imagePosition: "object-center",
    summary:
      "Upstegy shaped a branded event concept for school principals and education decision-makers in Kerala.",
    situation:
      "School principals and education decision-makers across Kerala needed a dedicated, authoritative forum to address leadership, institutional management, and academic priorities.",
    role: "Upstegy developed the branded event concept, defining its positioning, target audience, and programme architecture.",
    workCompleted:
      "Structured the event positioning, audience definition, programme themes, and communication framework to convene school heads and education leaders across Kerala.",
    deliverables: [
      "Branded event concept and positioning",
      "Target audience definition and curation model",
      "Programme architecture and session themes",
      "Event communication framework",
    ],
    relatedServices: ["Brand and marketing strategy"],
    relatedEvent: {
      label: "View upcoming & past events",
      href: "/#events",
    },
  },
  {
    id: "iset",
    client: "iSet",
    seoTitle: "iSet: Positioning a Talent Test for School Students",
    metaDescription:
      "How Upstegy developed brand placement and process planning for iSet, a talent test for school students.",
    headline: "iSet: positioning and process planning for a student talent test",
    sector: "Education and assessment",
    engagement: "Brand placement and process planning",
    location: "Kerala, India",
    timeline: "Advisory Engagement",
    imageSrc: "/images/approach/approach-assess.jpg",
    imageAlt:
      "Temporary visual representing iSet brand placement and operating process planning",
    imagePosition: "object-center",
    logoSrc: "/images/clients/iset.png",
    logoWidth: 500,
    logoHeight: 200,
    summary:
      "Upstegy developed brand placement and planned the operating process for iSet’s talent test for school students.",
    situation:
      "iSet, a talent test for school students, required clear brand placement with schools and parents alongside a structured, repeatable process for running the assessment.",
    role: "Upstegy planned the brand placement strategy, school communication framework, and end-to-end operating process stages for delivery by the iSet team.",
    workCompleted:
      "Developed the brand placement strategy, structured the school communication plan, and mapped the operational process stages required to administer the test consistently.",
    deliverables: [
      "Dedicated brand placement strategy",
      "School and student communication plan",
      "End-to-end test administration process stages",
      "Operational coordination checklist",
    ],
    relatedServices: [
      "Brand and marketing strategy",
      "Operations, SOPs and management systems",
    ],
  },
];

export function getCaseStudyById(id: string): CaseStudyItem | undefined {
  return caseStudies.find((study) => study.id === id);
}
