import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  HiArrowUpRight,
  HiOutlineArrowTrendingUp,
  HiOutlineBanknotes,
  HiOutlineCalendarDays,
  HiOutlineChartBarSquare,
  HiOutlineClipboardDocumentList,
  HiOutlineDocumentText,
  HiOutlineMap,
  HiOutlinePresentationChartBar,
  HiOutlineUserGroup,
} from "react-icons/hi2";
import { CapabilityCard } from "@/components/home/CapabilityCard";
import { FaqSection } from "@/components/home/FaqSection";
import { SectorsWeServeSection } from "@/components/home/SectorsWeServeSection";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { BrandStar } from "@/components/ui/BrandStar";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { createPageMetadata } from "@/lib/metadata";
import { pageFaqs } from "@/lib/page-faqs";
import { PageSchema } from "@/lib/page-schema";

const pageTitle = "Business and Management Consulting Services | Upstegy";
const description =
  "Explore Upstegy’s business and management consulting services, including corporate strategy, finance, operations, HR, sales, family business and M&A support.";

const baseMetadata = createPageMetadata({
  title: "Services",
  description,
  path: "/services",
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

const serviceGroups = [
  {
    id: "corporate-strategy",
    title: "Corporate Strategy and Growth Advisory",
    overview:
      "Corporate strategy, business growth planning, market assessment, diversification, expansion and strategic roadmaps.",
    imageSrc: "/images/coroporate_strategy.jpg",
  },
  {
    id: "business-planning",
    title: "Business Planning and Project Advisory",
    overview:
      "New venture planning, feasibility studies, business plans, DPRs, financial projections and project assessment.",
    imageSrc: "/images/business_planning.jpg",
  },
  {
    id: "finance-strategy",
    title: "Finance Strategy and Performance Advisory",
    overview:
      "Financial strategy, budgeting, management accounts review, cash flow, working capital, profitability and virtual CFO support.",
    imageSrc: "/images/financia_strategy.jpg",
  },
  {
    id: "operations-systems",
    title: "Operations and Management Systems",
    overview:
      "Operating model review, process improvement, SOP frameworks, internal controls, ERP readiness and management reporting.",
    imageSrc: "/images/operation_management.jpg",
  },
  {
    id: "organisation-people",
    title: "Organisation and People Advisory",
    overview:
      "Organisation design, HR systems, job architecture, performance management, leadership development and succession preparation.",
    imageSrc: "/images/organisation_people.jpg",
  },
  {
    id: "sales-market",
    title: "Sales and Market Development",
    overview:
      "Sales strategy, sales process design, pipeline management, sales training, channel development and customer retention.",
    imageSrc: "/images/sales_market_development.jpg",
  },
  {
    id: "brand-marketing",
    title: "Brand and Marketing Advisory",
    overview:
      "Brand positioning, go-to-market strategy, marketing plans, channel selection, agency briefs and performance review.",
    imageSrc: "/images/brand_market.jpg",
  },
  {
    id: "family-business",
    title: "Family Business Advisory",
    overview:
      "Family governance, professionalisation, next-generation readiness, succession planning and business continuity.",
    imageSrc: "/images/family_business.jpg",
  },
  {
    id: "ma-transaction",
    title: "M&A and Transaction Support",
    overview:
      "Strategic assessment, transaction readiness, business review, financial information preparation and coordination with specialist advisers.",
    imageSrc: "/images/m&a_transaction.jpg",
  },
  {
    id: "corporate-learning",
    title: "Corporate Learning and Founder Development",
    overview:
      "Corporate training, management development, sales capability, founder mentoring and one-to-one advisory.",
    imageSrc: "/images/corporate_learning.jpg",
  },
] as const;

const advisoryOutputs = [
  {
    label: "Detailed project reports and feasibility studies",
    bgImage: "/images/business_planning.jpg",
    Icon: HiOutlineDocumentText,
  },
  {
    label: "Business plans and financial models",
    bgImage: "/images/financia_strategy.jpg",
    Icon: HiOutlinePresentationChartBar,
  },
  {
    label: "Strategic roadmaps and annual operating plans",
    bgImage: "/images/coroporate_strategy.jpg",
    Icon: HiOutlineMap,
  },
  {
    label: "SOP frameworks and process documentation structures",
    bgImage: "/images/operation_management.jpg",
    Icon: HiOutlineClipboardDocumentList,
  },
  {
    label:
      "Management information systems, KPI frameworks and review calendars",
    bgImage: "/images/approach/approach-assess.jpg",
    Icon: HiOutlineCalendarDays,
  },
  {
    label: "CEO dashboards and board review packs",
    bgImage: "/images/approach/approach-diagnose.jpg",
    Icon: HiOutlineChartBarSquare,
  },
  {
    label: "Monthly virtual CFO review packs",
    bgImage: "/images/stages/stage-growing.jpg",
    Icon: HiOutlineBanknotes,
  },
  {
    label: "Organisation charts, role descriptions and HR process frameworks",
    bgImage: "/images/organisation_people.jpg",
    Icon: HiOutlineUserGroup,
  },
  {
    label: "Sales playbooks and pipeline frameworks",
    bgImage: "/images/sales_market_development.jpg",
    Icon: HiOutlineArrowTrendingUp,
  },
] as const;

export default function ServicesPage() {
  return (
    <InteriorShell>
      <PageSchema
        path="/services"
        title={pageTitle}
        description={description}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
        faq={[...pageFaqs.services]}
      />

      <main id="main" className="bg-white text-base-content">
        {/* 1. Editorial Hero (55/45 split above 2/3 image + 1/3 orange card) */}
        <section
          aria-labelledby="services-hero-heading"
          className="bg-white py-16 text-base-content md:py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:items-start lg:gap-12">
              <h1
                id="services-hero-heading"
                className="text-[clamp(2rem,1.15rem+2vw,3.1rem)] leading-[1.08] font-medium tracking-[-0.035em] text-[#05074d]"
              >
                <span className="lg:block">Business and management</span>{" "}
                <span className="font-serif-display italic lg:block">
                  advisory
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
                    href="#offerings"
                    className="inline-flex min-h-[2.75rem] items-center justify-center rounded-[10px] border border-[#05074d]/25 px-5 py-2.5 text-sm font-normal text-[#05074d] transition-colors hover:border-[#05074d] hover:bg-[#f4f4f4]"
                  >
                    Explore service groups
                  </Link>
                </div>
                <p className="mt-3.5 max-w-md text-left text-sm leading-[1.6] text-base-content/75 md:text-[0.9375rem]">
                  Upstegy brings these areas into a coordinated advisory
                  engagement where required—assessing your position, defining
                  priorities, and establishing the plans, frameworks, and
                  routines needed to take the work forward.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-3 lg:items-stretch">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#f4f4f4] md:aspect-[16/9] md:rounded-3xl lg:col-span-2 lg:aspect-auto lg:min-h-[24rem]">
                <Image
                  src="/images/coroporate_strategy.jpg"
                  alt="Upstegy business and management advisory session"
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

              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#263eff] p-7 text-white md:rounded-3xl md:p-8 lg:col-span-1">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-[#93C5FD]/40 via-[#60A5FA]/15 to-transparent"
                />
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <p className="text-sm font-medium leading-[1.4] text-white/90">
                    Business performance is shaped by decisions across the
                    company.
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
                    <span>Strategy sets direction.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-white"
                      aria-hidden
                    />
                    <span>Finance tests the commercial case.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-white"
                      aria-hidden
                    />
                    <span>Operating systems determine how work gets done.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-white"
                      aria-hidden
                    />
                    <span>People and leadership establish accountability.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-white"
                      aria-hidden
                    />
                    <span>
                      Sales and marketing connect the business with its market.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Service Groups (4-column portrait image cards) */}
        <section
          id="offerings"
          aria-labelledby="service-groups-heading"
          className="bg-white pt-8 pb-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <SectionEyebrow>Service groups</SectionEyebrow>
                <h2
                  id="service-groups-heading"
                  className="mt-5 text-[clamp(2rem,1.25rem+2.2vw,56px)] leading-[1.08] font-medium tracking-[-0.025em] text-[#05074d]"
                >
                  Our <span className="font-serif-display italic">Services</span>
                </h2>
                <p className="mt-4 text-sm leading-[1.65] text-base-content/75 md:text-base">
                  Upstegy brings these areas into a coordinated advisory
                  engagement where required. We work with owners and management
                  teams to assess the current position, define priorities and
                  establish the plans, frameworks and management routines needed
                  to take the work forward.
                </p>
              </div>
              <SharpCtaButton
                href="/book-a-strategy-call"
                label="Book a strategy call"
                variant="navy"
                className="shrink-0 self-start sm:self-end"
              />
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {serviceGroups.map((service) => (
                <Link
                  key={service.id}
                  href="/contact"
                  aria-label={`${service.title} — ${service.overview}`}
                  className="group relative flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-xl bg-[#05074d] p-6 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff] lg:min-h-[31rem]"
                >
                  <Image
                    src={service.imageSrc}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-transparent"
                    aria-hidden
                  />

                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <h3 className="text-[clamp(1.25rem,1.1rem+0.4vw,1.5rem)] leading-[1.2] font-medium tracking-[-0.02em] text-white">
                      {service.title}
                    </h3>
                    <span
                      className="card-arrow-circle inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white/15 text-white backdrop-blur-sm transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#05074d]"
                      aria-hidden
                    >
                      <span className="card-arrow-circle__stage">
                        <span className="card-arrow-circle__arrow card-arrow-circle__arrow--exit">
                          <HiArrowUpRight className="size-4" aria-hidden />
                        </span>
                        <span className="card-arrow-circle__arrow card-arrow-circle__arrow--enter">
                          <HiArrowUpRight className="size-4" aria-hidden />
                        </span>
                      </span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </section>

        {/* 3. Corporate Learning And Founder Development */}
        <section
          id="corporate-learning"
          aria-labelledby="corporate-learning-heading"
          className="bg-white py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
              {/* Left rounded photo panel */}
              <div className="relative flex flex-col justify-center overflow-hidden rounded-3xl bg-[#0a0a0a] p-8 text-white md:p-12">
                <Image
                  src="/images/founder_development.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover object-center"
                  aria-hidden
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/25"
                  aria-hidden
                />
                <div className="relative z-10">
                  <SectionEyebrow
                    className="eyebrow-muted"
                    style={{ backgroundColor: "#ffffff" }}
                  >
                    Capability building
                  </SectionEyebrow>
                  <h2
                    id="corporate-learning-heading"
                    className="mt-5 text-[clamp(2rem,1.25rem+2.2vw,56px)] leading-[1.08] font-medium tracking-[-0.025em] text-white"
                  >
                    Corporate Learning And Founder Development
                  </h2>
                  <p className="mt-5 text-base leading-[1.7] text-white/85">
                    Corporate learning builds management capability through
                    training and development for managers and teams, including
                    sales training and the LEAP engagement. Founder mentoring
                    offers one-to-one advisory conversations for founders,
                    family business owners and successors.
                  </p>
                </div>
              </div>

              {/* Right 2-column cards outside the photo box */}
              <div className="grid gap-5 sm:grid-cols-2">
                <article className="relative isolate flex h-full min-h-[22rem] flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-[#EA580C] text-white md:min-h-[25rem] lg:min-h-[28rem]">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[#FDBA74]/45 via-[#FB923C]/20 to-transparent"
                  />
                  <div className="relative z-10 flex flex-col gap-3 px-7 pt-7 md:px-8 md:pt-8">
                    <div className="flex w-full items-center justify-between gap-3">
                      <span className="rounded-full border border-white/35 px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.1em] text-white uppercase">
                        Teams
                      </span>
                      <BrandStar
                        size={20}
                        className="eyebrow-star brightness-0 invert"
                      />
                    </div>
                    <h3 className="text-[1.35rem] leading-[1.2] font-medium tracking-[-0.02em] text-white">
                      Corporate Learning &amp; LEAP
                    </h3>
                  </div>
                  <p className="inner-curve relative z-10 mt-auto w-full bg-[#C2410C] px-7 pt-10 pb-7 text-sm leading-[1.65] text-white/95 md:px-8 md:pb-8">
                    Structured training and development for managers and teams,
                    including practical sales training and the LEAP engagement.
                  </p>
                </article>

                <article className="relative isolate flex h-full min-h-[22rem] flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-[#263eff] text-white md:min-h-[25rem] lg:min-h-[28rem]">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[#93C5FD]/45 via-[#60A5FA]/20 to-transparent"
                  />
                  <div className="relative z-10 flex flex-col gap-3 px-7 pt-7 md:px-8 md:pt-8">
                    <div className="flex w-full items-center justify-between gap-3">
                      <span className="rounded-full border border-white/35 px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.1em] text-white uppercase">
                        Leaders
                      </span>
                      <BrandStar
                        size={20}
                        className="eyebrow-star brightness-0 invert"
                      />
                    </div>
                    <h3 className="text-[1.35rem] leading-[1.2] font-medium tracking-[-0.02em] text-white">
                      Founder Mentoring
                    </h3>
                  </div>
                  <p className="inner-curve relative z-10 mt-auto w-full bg-[#1425B8] px-7 pt-10 pb-7 text-sm leading-[1.65] text-white/95 md:px-8 md:pb-8">
                    One-to-one advisory conversations for founders, family
                    business owners and successors navigating key decisions.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Advisory Outputs */}
        <section
          id="advisory-outputs"
          aria-labelledby="advisory-outputs-heading"
          className="bg-white py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="grid items-end gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12">
              <div>
                <SectionEyebrow>Deliverables</SectionEyebrow>
                <h2
                  id="advisory-outputs-heading"
                  className="mt-5 text-[clamp(2rem,1.25rem+2.2vw,56px)] leading-[1.08] font-medium tracking-[-0.025em] text-[#05074d]"
                >
                  Advisory Outputs
                </h2>
              </div>
              <p className="text-sm leading-[1.55] text-base-content/75 lg:ml-auto lg:max-w-[36rem] lg:pb-2 lg:text-right">
                Most engagements conclude with a defined output that the client
                keeps and operates. These are prepared within the agreed scope
                and written for the client’s own team to run.
              </p>
            </div>

            <ul className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {advisoryOutputs.map(({ label, bgImage, Icon }) => (
                <li key={label}>
                  <CapabilityCard
                    label={label}
                    bgImage={bgImage}
                    icon={<Icon className="size-5" aria-hidden />}
                    showAccentBorder={false}
                    hoverVariant="fill"
                  />
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm leading-relaxed text-base-content/75">
              See{" "}
              <Link
                href="/#tools"
                className="font-medium text-[#263eff] underline underline-offset-4 hover:text-[#05074d]"
              >
                management tools
              </Link>{" "}
              for the review instruments Upstegy designs with clients.
            </p>
          </div>
        </section>

        {/* 5. Industries We Serve */}
        <SectorsWeServeSection surface="white" />

        {/* 6. Services FAQ */}
        <FaqSection
          items={pageFaqs.services}
          idPrefix="services-faq"
          sectionId="services-faq"
          headingId="services-faq-heading"
        />

        {/* 7. Scope Of Advice + Closing CTA */}
        <section
          id="scope-of-advice"
          aria-labelledby="scope-of-advice-heading"
          className="bg-white py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="relative flex min-h-[26rem] items-center overflow-hidden rounded-3xl bg-[#05074d] p-8 text-white md:min-h-[32rem] md:p-14">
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
                  Scope of advice
                </SectionEyebrow>
                <h2
                  id="scope-of-advice-heading"
                  className="mt-5 text-[clamp(2rem,1.25rem+2.2vw,52px)] leading-[1.08] font-medium tracking-[-0.03em] text-white"
                >
                  Bring us the business issue you are working on.
                </h2>
                <p className="mt-5 text-sm leading-[1.7] text-white/80 md:text-base">
                  Upstegy provides advisory and review work. Statutory audit,
                  tax filing, legal advice, independent valuation and regulated
                  investment advice are carried out by appropriately qualified
                  professionals, and we coordinate with them where an
                  assignment requires.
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
