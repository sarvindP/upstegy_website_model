import type { Metadata } from "next";
import Image from "next/image";
import { FaqSection } from "@/components/home/FaqSection";
import {
  InsightsCatalog,
  type InsightArticle,
} from "@/components/insights/InsightsCatalog";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { createPageMetadata } from "@/lib/metadata";
import { pageFaqs } from "@/lib/page-faqs";
import { PageSchema } from "@/lib/page-schema";

const pageTitle =
  "Business Insights on Strategy, Finance and Management | Upstegy";
const description =
  "Analysis and guidance from Upstegy on business strategy, finance, operations, family business, sales and leadership for owners and management teams.";

const baseMetadata = createPageMetadata({
  title: "Business Insights on Strategy, Finance and Management",
  description,
  path: "/insights",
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

const articles: readonly InsightArticle[] = [
  {
    title:
      "The Trojan Horse in branding: a consultant's view of the oldest trick in the book, and why it still works",
    category: "Brand and marketing",
    author: "Abdul Basith",
    publishedDate: "19 December 2025",
    updatedDate: "2026",
    summary:
      "A consultant’s view on positioning, entry wedges, and why clear differentiation outlasts noisy ad spend.",
    serviceLabel: "Brand and marketing strategy",
    serviceHref: "/services",
    imageSrc: "/images/brand_market.jpg",
  },
  {
    title: "What Mamaearth's plateau teaches businesses",
    category: "Business strategy and growth",
    author: "Abdul Basith",
    publishedDate: "21 May 2025",
    updatedDate: "2026",
    summary:
      "Why rapid top-line reach eventually meets distribution and margin limits without stronger fundamentals.",
    serviceLabel: "Corporate strategy, Sales and market development",
    serviceHref: "/services",
    imageSrc: "/images/coroporate_strategy.jpg",
  },
  {
    title: "Inside Kerala's healthcare gold rush",
    category: "Healthcare",
    author: "Abdul Basith",
    publishedDate: "2 May 2025",
    updatedDate: "2026",
    summary:
      "What hospital expansion, investor interest, and rising patient expectations mean for clinic and hospital owners.",
    serviceLabel: "Healthcare industry page, Corporate strategy",
    serviceHref: "/industries",
    imageSrc: "/images/organisation_people.jpg",
  },
  {
    title: "Why is my business growing while profit is falling?",
    category: "Finance and profitability",
    author: "Upstegy Advisory",
    publishedDate: "November 2026",
    summary:
      "Spotting hidden margin leaks, discounting habits, and working-capital strain before cash gets tight.",
    serviceLabel: "Finance strategy",
    serviceHref: "/services",
    imageSrc: "/images/financia_strategy.jpg",
  },
  {
    title: "When should a growing business hire a management consultant?",
    category: "Business strategy and growth",
    author: "Upstegy Advisory",
    publishedDate: "November 2026",
    summary:
      "Recognising the inflection points where external analysis, commercial discipline, and structured scoping pay off.",
    serviceLabel: "Corporate strategy",
    serviceHref: "/services",
    imageSrc: "/images/coroporate_strategy.jpg",
  },
  {
    title: "How to build a three-year growth plan for an SME",
    category: "Business strategy and growth",
    author: "Upstegy Advisory",
    publishedDate: "November 2026",
    summary:
      "Choosing priority markets, sequencing capital, and translating three-year goals into annual operating plans.",
    serviceLabel: "Corporate strategy",
    serviceHref: "/services",
    imageSrc: "/images/approach/approach-assess.jpg",
  },
  {
    title: "Which financial KPIs should a business owner review every month?",
    category: "Finance and profitability",
    author: "Upstegy Advisory",
    publishedDate: "November 2026",
    summary:
      "Moving beyond statutory accounts to track gross margin, cash conversion, receivables ageing, and unit economics.",
    serviceLabel: "Finance strategy, CEO dashboard",
    serviceHref: "/services",
    imageSrc: "/images/financia_strategy.jpg",
  },
  {
    title: "How to write SOPs for a growing company",
    category: "Operations and management systems",
    author: "Upstegy Advisory",
    publishedDate: "November 2026",
    summary:
      "Starting with high-risk workflows, naming clear owners, and reviewing exceptions on a fixed cadence.",
    serviceLabel: "Operations and SOPs",
    serviceHref: "/services",
    imageSrc: "/images/operation_management.jpg",
  },
  {
    title:
      "What a family business should settle before the next generation takes over",
    category: "Family business and succession",
    author: "Upstegy Advisory",
    publishedDate: "November 2026",
    summary:
      "Separating ownership, family expectations, and day-to-day management roles in writing before transition.",
    serviceLabel: "Family business advisory",
    serviceHref: "/services",
    imageSrc: "/images/family_business.jpg",
  },
  {
    title: "How to set up a sales team with targets that hold",
    category: "Sales and market development",
    author: "Upstegy Advisory",
    publishedDate: "November 2026",
    summary:
      "Aligning territory design, pipeline definitions, and review routines so revenue targets hold through the year.",
    serviceLabel: "Sales and market development",
    serviceHref: "/services",
    imageSrc: "/images/sales_market_development.jpg",
  },
  {
    title: "How to prepare a business for sale or investment",
    category: "M&A and transaction readiness",
    author: "Upstegy Advisory",
    publishedDate: "November 2026",
    summary:
      "Cleaning up financial reporting, documenting key contracts, and reducing founder dependency ahead of diligence.",
    serviceLabel: "M&A advisory",
    serviceHref: "/services",
    imageSrc: "/images/m&a_transaction.jpg",
  },
  {
    title:
      "How to design a performance appraisal system for 50 employees",
    category: "Leadership and people",
    author: "Upstegy Advisory",
    publishedDate: "November 2026",
    summary:
      "Setting clear role expectations, measurable KPIs, and fair review conversations without adding bureaucracy.",
    serviceLabel: "Organisation and people",
    serviceHref: "/services",
    imageSrc: "/images/corporate_learning.jpg",
  },
  {
    title: "What to include in a business plan for a bank or an investor",
    category: "New business and investment planning",
    author: "Upstegy Advisory",
    publishedDate: "November 2026",
    summary:
      "Structuring market evidence, unit economics, cash-flow assumptions, and repayment or return scenarios.",
    serviceLabel: "Business planning and DPR",
    serviceHref: "/services",
    imageSrc: "/images/business_planning.jpg",
  },
];



export default function InsightsPage() {
  return (
    <InteriorShell>
      <PageSchema
        path="/insights"
        title={pageTitle}
        description={description}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ]}
        faq={[...pageFaqs.insights]}
      />

      <main id="main" className="bg-white text-base-content">
        {/* 1. Editorial Header + Featured Split */}
        <section
          aria-labelledby="insights-hero-heading"
          className="bg-white py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="max-w-3xl">
              <SectionEyebrow>Insights</SectionEyebrow>
              <h1
                id="insights-hero-heading"
                className="mt-5 text-[clamp(2.25rem,1.35rem+2.8vw,4rem)] leading-[1.05] font-medium tracking-[-0.035em] text-[#05074d]"
              >
                Insights for business owners and{" "}
                <span className="font-serif-display italic">
                  management teams
                </span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-[1.65] text-base-content/75 md:text-[1.0625rem]">
                Articles and practical guidance from Upstegy on the questions
                that sit behind business decisions, carrying an author,
                publication date, sources, and links to the matching service.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.35fr)] lg:items-stretch">
              <article className="flex flex-col justify-between rounded-3xl bg-[#f4f4f4] p-7 md:p-9">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.08em] text-[#05074d] uppercase">
                      <span
                        className="size-1.5 rounded-full bg-[#263eff]"
                        aria-hidden
                      />
                      {articles[0].category}
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-[0.6875rem] font-medium tracking-[0.06em] text-base-content/65 uppercase">
                      {articles[0].publishedDate}
                    </span>
                  </div>

                  <h2 className="mt-6 text-[clamp(1.45rem,1.2rem+0.8vw,1.95rem)] leading-[1.2] font-medium tracking-[-0.025em] text-[#05074d]">
                    {articles[0].title}
                  </h2>
                </div>

                <div className="mt-10 pt-6">
                  <p className="text-sm leading-[1.65] text-base-content/75 md:text-[0.9375rem]">
                    {articles[0].summary}
                  </p>
                  <div className="mt-6">
                    <SharpCtaButton
                      href="#articles"
                      label="Browse all insights"
                      variant="navy"
                      size="sm"
                    />
                  </div>
                </div>
              </article>

              <div className="relative min-h-[20rem] overflow-hidden rounded-3xl bg-[#f4f4f4] md:min-h-[26rem]">
                <Image
                  src="/images/c69a3788-dd04-40ad-ae7f-f641003603ac 2.JPG"
                  alt={articles[0].title}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Filterable Articles + Decision Prompt */}
        <InsightsCatalog articles={articles} />

        {/* 3. Insights FAQ */}
        <FaqSection
          items={pageFaqs.insights}
          idPrefix="insights-faq"
          sectionId="insights-faq"
          headingId="insights-faq-heading"
        />
      </main>
    </InteriorShell>
  );
}
