import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqSection } from "@/components/home/FaqSection";
import {
  IndustriesGridModal,
  type IndustryModalItem,
} from "@/components/industries/IndustriesGridModal";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { BrandStar } from "@/components/ui/BrandStar";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { createPageMetadata } from "@/lib/metadata";
import { pageFaqs } from "@/lib/page-faqs";
import { PageSchema } from "@/lib/page-schema";

const pageTitle = "Industries We Serve | Upstegy";
const description =
  "Industries Upstegy advises across India and the GCC—education, consumer and food brands, manufacturing, hospitality, wholesale and retail, healthcare, travel, technology, financial services, and real estate.";

const baseMetadata = createPageMetadata({
  title: "Industries",
  description,
  path: "/industries",
});

export const metadata: Metadata = {
  ...baseMetadata,
  title: pageTitle,
  openGraph: {
    ...baseMetadata.openGraph,
    title: pageTitle,
  },
  twitter: {
    ...baseMetadata.twitter,
    title: pageTitle,
  },
};

const industries: readonly IndustryModalItem[] = [
  {
    id: "education",
    number: "01",
    shortLabel: "Education",
    cardTitle: "Education Groups and Institutions",
    minorTitle: "Operating systems, role clarity & institutional brand positioning.",
    heading: "Consulting for Education Groups and Institutions",
    imageSrc: "/images/corporate_learning.jpg",
    paragraphs: [
      "School groups and education businesses run two operations at once: an academic one and a commercial one. The commercial side often grows faster than its management systems. Roles overlap between institutions in a group, reporting differs from school to school, and the brand says less about the organisation than its work deserves.",
      "Upstegy advises education groups on operating systems and role clarity, on organisation and HR structures, and on brand positioning for institutions and education businesses. We also design branded leadership events that bring decision-makers together.",
    ],
    relatedWorkLabel: "Related work",
    relatedWork: [
      { label: "IAME", href: "/case-studies" },
      { label: "Edufy", href: "/case-studies" },
      { label: "Principal Confluence", href: "/case-studies" },
      { label: "iSet", href: "/case-studies" },
    ],
    relatedServices: [
      "Organisation and people advisory",
      "Brand and marketing strategy",
      "Operations, SOPs and management systems",
    ],
    ctaIntro: "Discuss an education engagement.",
  },
  {
    id: "consumer-brands-food",
    number: "02",
    shortLabel: "Consumer & Food",
    cardTitle: "Consumer Brands and Food Businesses",
    minorTitle: "Brand positioning, channel strategy, e-commerce & margin control.",
    heading: "Consulting for Consumer Brands and Food Businesses",
    imageSrc: "/images/brand_market.jpg",
    paragraphs: [
      "A consumer brand that begins with a loyal local customer base meets new requirements when it grows. Orders taken on WhatsApp need an order system. A product that sells well needs a margin view by channel. A brand built by its founder needs a position that new customers and distributors can understand.",
      "Upstegy advises consumer and food businesses on brand positioning, sales and channel strategy, the move to e-commerce, business planning for new product lines, and the financial and operating controls that support growth.",
    ],
    relatedWorkLabel: "Related work",
    relatedWork: [{ label: "Juza Foods", href: "/case-studies" }],
    relatedServices: [
      "Sales and market development",
      "Brand and marketing strategy",
      "Finance strategy and performance advisory",
      "Business planning, feasibility and project advisory",
    ],
    ctaIntro: "Discuss a consumer brand engagement.",
  },
  {
    id: "manufacturing",
    number: "03",
    shortLabel: "Manufacturing",
    cardTitle: "Manufacturing and Food Processors",
    minorTitle: "SOP frameworks, inventory, working capital & product costing.",
    heading: "Consulting for Manufacturing and Food Processors",
    imageSrc: "/images/operation_management.jpg",
    paragraphs: [
      "Manufacturers carry cash in raw material, work in progress and finished stock, and a small error in planning or costing shows quickly in margin. Production schedules, quality checks and purchasing often depend on a few experienced people and are documented only in part.",
      "Upstegy advises manufacturers on process review and SOP frameworks, inventory and working capital, product costing and margin analysis, management reporting, and the organisation structure that production and sales teams need as volume grows. Technical engineering and food safety certification remain with qualified specialists.",
    ],
    relatedServices: [
      "Operations, SOPs and management systems",
      "Finance strategy and performance advisory",
      "Business planning, feasibility and project advisory",
    ],
    ctaIntro: "Discuss a manufacturing engagement.",
  },
  {
    id: "hospitality",
    number: "04",
    shortLabel: "Hospitality",
    cardTitle: "Hospitality and Restaurant Businesses",
    minorTitle: "Concept positioning, unit economics, DPRs & multi-outlet standards.",
    heading: "Consulting for Hospitality and Restaurant Businesses",
    imageSrc: "/images/sales_market_development.jpg",
    paragraphs: [
      "A restaurant or hospitality concept is judged on its positioning, its unit economics and the consistency of its service. Investors and lenders ask for each of these in numbers, and owners who expand find that what worked in one location needs documenting before it can work in a second.",
      "Upstegy advises on concept positioning, feasibility and project reports, financial projections for investors, operating procedures and service standards, and the management reporting needed to run several outlets.",
    ],
    relatedServices: [
      "Business planning, feasibility and project advisory",
      "Brand and marketing strategy",
      "Operations, SOPs and management systems",
    ],
    ctaIntro: "Discuss a hospitality engagement.",
  },
  {
    id: "wholesale-retail",
    number: "05",
    shortLabel: "Wholesale & Retail",
    cardTitle: "Wholesale, Trading and Retail Companies",
    minorTitle: "Sales targets, stock turn, receivables discipline & team training.",
    heading: "Consulting for Wholesale, Trading and Retail Companies",
    imageSrc: "/images/business_planning.jpg",
    paragraphs: [
      "Trading businesses live on stock turn, credit terms and the performance of their sales teams. Margins are thin enough that a few weeks of slow stock or late collections changes the year. Owners are often involved in pricing, credit and large customers at a level of detail that leaves little time for planning.",
      "Upstegy advises on sales strategy and targets, inventory and receivables discipline, management reporting, organisation and role clarity, and training for sales and department heads.",
    ],
    relatedServices: [
      "Sales and market development",
      "Finance strategy and performance advisory",
      "Corporate learning",
    ],
    ctaIntro: "Discuss a trading or retail engagement.",
  },
  {
    id: "healthcare",
    number: "06",
    shortLabel: "Healthcare",
    cardTitle: "Healthcare and Wellness Businesses",
    minorTitle: "Market studies, expansion strategy & investor preparation.",
    heading: "Consulting for Healthcare and Wellness Businesses",
    imageSrc: "/images/organisation_people.jpg",
    paragraphs: [
      "Kerala’s healthcare sector is drawing hospital groups, private equity and wellness developers, and the owners of clinics and mid-sized hospitals now face decisions on expansion, partnership and specialisation at a pace they have not seen before. Patient experience, clinical staffing, referral networks and international patients each bring their own operating demands.",
      "Upstegy advises healthcare entrepreneurs, hospital groups and investors on market studies, expansion and partnership strategy, positioning with patients and referring doctors, operating systems and management reporting, and the preparation of information for investors. Clinical, regulatory and accreditation matters remain with qualified specialists.",
    ],
    relatedWorkLabel: "Related reading",
    relatedWork: [
      { label: "Inside Kerala’s healthcare gold rush", href: "/insights" },
    ],
    relatedServices: [
      "Corporate strategy and growth advisory",
      "Business planning, feasibility and project advisory",
      "M&A and transaction advisory support",
    ],
    ctaIntro: "Discuss a healthcare engagement.",
  },
  {
    id: "travel-tourism",
    number: "07",
    shortLabel: "Travel & Tourism",
    cardTitle: "Travel and Tourism Businesses",
    minorTitle: "Product positioning, partner distribution & GCC market growth.",
    heading: "Consulting for Travel and Tourism Businesses",
    imageSrc: "/images/approach/approach-embed.jpg",
    paragraphs: [
      "Tour operators, destination management companies and experience providers compete on products that are easy to copy and margins that move with the season. Growth depends on partnerships with agents and suppliers abroad, on reliable operations across many bookings and on an offer that travellers can tell apart from the next one.",
      "Upstegy advises travel businesses on product positioning, partnership and distribution strategy, pricing and margin by package, booking and operations systems, and expansion into GCC and other international source markets.",
    ],
    relatedServices: [
      "Brand and marketing strategy",
      "Sales and market development",
      "Operations, SOPs and management systems",
    ],
    ctaIntro: "Discuss a travel engagement.",
  },
  {
    id: "technology",
    number: "08",
    shortLabel: "Technology",
    cardTitle: "Technology and Digital Businesses",
    minorTitle: "Go-to-market strategy, pricing structure & repeatable sales.",
    heading: "Consulting for Technology and Digital Businesses",
    imageSrc: "/images/stages/stage-growing.jpg",
    paragraphs: [
      "SaaS companies, IT service firms and digital platforms often reach a working product before they reach a repeatable way to sell it. The founders sell, the pricing has grown by exception and the team has been hired for the last stage of growth, not the next.",
      "Upstegy advises technology businesses, from pre-revenue to post-Series A, on go-to-market strategy, segment and pricing choices, the sales and customer success process, organisation structure as the team grows, and preparation for investor discussions.",
    ],
    relatedServices: [
      "Corporate strategy and growth advisory",
      "Sales and market development",
      "M&A and transaction advisory support",
    ],
    ctaIntro: "Discuss a technology engagement.",
  },
  {
    id: "financial-professional-services",
    number: "09",
    shortLabel: "Financial & Professional",
    cardTitle: "Financial and Professional Services",
    minorTitle: "Positioning, client acquisition, process design & partner structure.",
    heading: "Consulting for Financial and Professional Services Firms",
    imageSrc: "/images/financia_strategy.jpg",
    paragraphs: [
      "Financial and professional services firms sell trust before they sell a product. Client acquisition rests on reputation and referral, service quality depends on process discipline, and growth beyond the founding partners needs a structure for roles, pricing and accountability.",
      "Upstegy advises NBFCs, fintech companies, and legal and advisory firms on positioning, client acquisition, process design and automation requirements, partner and team structure, and management reporting. Regulatory compliance and licensing remain with the firm and its qualified advisers.",
    ],
    relatedServices: [
      "Brand and marketing strategy",
      "Operations, SOPs and management systems",
      "Organisation and people advisory",
    ],
    ctaIntro: "Discuss a professional services engagement.",
  },
  {
    id: "real-estate",
    number: "10",
    shortLabel: "Real Estate",
    cardTitle: "Real Estate and Construction",
    minorTitle: "Project feasibility, sales pipeline tracking & portfolio cash planning.",
    heading: "Consulting for Real Estate and Construction Companies",
    imageSrc: "/images/stages/stage-starting.jpg",
    paragraphs: [
      "Property developers and construction firms carry several projects at once, each with its own cash cycle, sales curve and risks. Sales teams work from lead lists that are rarely tracked to conversion, and a delay on one site affects cash across the rest.",
      "Upstegy advises property developers, construction firms and home services companies on project positioning and feasibility, the sales process and lead management, cash planning across projects, and the management reporting that gives owners a portfolio view.",
    ],
    relatedServices: [
      "Business planning, feasibility and project advisory",
      "Sales and market development",
      "Finance strategy and performance advisory",
    ],
    ctaIntro: "Discuss a real estate engagement.",
  },
];

export default function IndustriesPage() {
  return (
    <InteriorShell>
      <PageSchema
        path="/industries"
        title={pageTitle}
        description={description}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ]}
        faq={[...pageFaqs.industries]}
      />

      <main id="main" className="bg-white text-base-content">
        {/* 1. Editorial Hero (55/45 split above 2/3 image + 1/3 emerald card) */}
        <section
          aria-labelledby="industries-hero-heading"
          className="bg-white py-16 text-base-content md:py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:items-start lg:gap-12">
              <h1
                id="industries-hero-heading"
                className="text-[clamp(2rem,1.15rem+2vw,3.1rem)] leading-[1.08] font-medium tracking-[-0.035em] text-[#05074d]"
              >
                <span className="lg:block">Industries shaped by real</span>{" "}
                <span className="font-serif-display italic lg:block">
                  operating economics
                </span>
              </h1>

              <div className="flex flex-col items-start">
                <div className="flex flex-wrap items-center gap-3">
                  <SharpCtaButton
                    href="/book-a-strategy-call"
                    label="Book a strategy call"
                    variant="navy"
                  />
                  <Link
                    href="#industries-list"
                    className="inline-flex min-h-[2.75rem] items-center justify-center rounded-[10px] border border-[#05074d]/25 px-5 py-2.5 text-sm font-normal text-[#05074d] transition-colors hover:border-[#05074d] hover:bg-[#f4f4f4]"
                  >
                    Explore industries
                  </Link>
                </div>
                <p className="mt-3.5 max-w-md text-left text-sm leading-[1.6] text-base-content/75 md:text-[0.9375rem]">
                  Our advice adapts to the cash cycle, margins, and team
                  structure of each industry—working with founders and
                  management teams across Kerala, India, and the GCC.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-3 lg:items-stretch">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#f4f4f4] md:aspect-[16/9] md:rounded-3xl lg:col-span-2 lg:aspect-auto lg:min-h-[24rem]">
                <Image
                  src="/images/approach/approach-diagnose.jpg"
                  alt="Upstegy industry advisory across India and the GCC"
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-center"
                  priority
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                />
              </div>

              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#059669] p-7 text-white md:rounded-3xl md:p-8 lg:col-span-1">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-[#6EE7B7]/35 via-[#34D399]/15 to-transparent"
                />
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <p className="text-sm font-medium leading-[1.4] text-white/90">
                    Ten sectors we advise across India and the GCC:
                  </p>
                  <BrandStar
                    size={48}
                    className="size-12 shrink-0 brightness-0 invert motion-safe:animate-[hero-eyebrow-star-rotate_12s_linear_infinite]"
                  />
                </div>
                <ul className="relative z-10 mt-6 space-y-2 text-[0.9375rem] leading-[1.45] font-medium text-white">
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-white"
                      aria-hidden
                    />
                    <span>Education, healthcare &amp; institutions</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-white"
                      aria-hidden
                    />
                    <span>Consumer brands, food &amp; hospitality</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-white"
                      aria-hidden
                    />
                    <span>Manufacturing, wholesale &amp; retail</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-white"
                      aria-hidden
                    />
                    <span>Technology, real estate &amp; financial services</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Industries Portrait Cards (4-column Services card style + Popup Modal) */}
        <section
          id="industries-list"
          aria-labelledby="industries-list-heading"
          className="bg-white pt-8 pb-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <SectionEyebrow>Industries</SectionEyebrow>
                <h2
                  id="industries-list-heading"
                  className="mt-5 text-[clamp(2rem,1.25rem+2.2vw,56px)] leading-[1.08] font-medium tracking-[-0.025em] text-[#05074d]"
                >
                  Industries We Serve
                </h2>
                <p className="mt-4 text-sm leading-[1.65] text-base-content/75 md:text-base">
                  Select an industry below to read how we advise on operating
                  systems, commercial strategy, and financial performance.
                </p>
              </div>
              <SharpCtaButton
                href="/book-a-strategy-call"
                label="Book a strategy call"
                variant="navy"
                className="shrink-0 self-start sm:self-end"
              />
            </div>

            <IndustriesGridModal industries={industries} />
          </div>
        </section>

        {/* 3. Industries FAQ */}
        <FaqSection
          items={pageFaqs.industries}
          idPrefix="industries-faq"
          sectionId="industries-faq"
          headingId="industries-faq-heading"
        />

        {/* 4. Closing Rounded Banner */}
        <section
          aria-labelledby="industries-cta-heading"
          className="bg-white pb-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="relative flex min-h-[24rem] items-center overflow-hidden rounded-3xl bg-[#05074d] p-8 text-white md:min-h-[28rem] md:p-14">
              <Image
                src="/images/coroporate_strategy.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 90vw, 100vw"
                className="object-cover object-center"
                aria-hidden
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#0a0c10]/95 via-[#0a0c10]/78 to-[#0a0c10]/20"
                aria-hidden
              />
              <div className="relative z-10 max-w-xl">
                <SectionEyebrow
                  className="eyebrow-muted"
                  style={{ backgroundColor: "#ffffff" }}
                >
                  Discuss your industry
                </SectionEyebrow>
                <h2
                  id="industries-cta-heading"
                  className="mt-5 text-[clamp(2rem,1.25rem+2.2vw,52px)] leading-[1.08] font-medium tracking-[-0.03em] text-white"
                >
                  Bring us the operating reality of your business.
                </h2>
                <p className="mt-5 text-sm leading-[1.7] text-white/80 md:text-base">
                  Whether you are scaling an existing enterprise, entering a new
                  market, or tightening operational discipline, we start with the
                  decision in front of you.
                </p>
                <div className="mt-8">
                  <SharpCtaButton
                    href="/book-a-strategy-call"
                    label="Book a strategy call"
                    variant="surface"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </InteriorShell>
  );
}
