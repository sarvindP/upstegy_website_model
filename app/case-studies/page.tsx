import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CaseStudiesCatalog } from "@/components/case-studies/CaseStudiesCatalog";
import { FaqSection } from "@/components/home/FaqSection";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { BrandStar } from "@/components/ui/BrandStar";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { caseStudies } from "@/lib/case-studies";
import { createPageMetadata } from "@/lib/metadata";
import { pageFaqs } from "@/lib/page-faqs";
import { PageSchema } from "@/lib/page-schema";
import { absoluteUrl } from "@/lib/site-config";

const pageTitle = "Upstegy Case Studies | Client Work in India & GCC";
const description =
  "Explore Upstegy case studies across India and the GCC, covering business planning, e-commerce, management systems, education and brand positioning.";

const baseMetadata = createPageMetadata({
  title: "Case Studies",
  description,
  path: "/case-studies",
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

const structureItems = [
  {
    number: "01",
    title: "Client situation",
    detail: "The operating context and business constraints at the start.",
    bgClass: "bg-[#EA580C]",
    topGlowClass:
      "from-[#FDBA74]/45 via-[#FB923C]/20 to-transparent",
    bottomClass: "bg-[#C2410C]",
  },
  {
    number: "02",
    title: "Upstegy’s agreed role",
    detail: "The advisory scope defined with founders or leadership.",
    bgClass: "bg-[#263eff]",
    topGlowClass:
      "from-[#93C5FD]/45 via-[#60A5FA]/20 to-transparent",
    bottomClass: "bg-[#1425B8]",
  },
  {
    number: "03",
    title: "Work completed",
    detail: "The frameworks, plans, or systems prepared during the mandate.",
    bgClass: "bg-[#05074d]",
    topGlowClass:
      "from-[#60A5FA]/30 via-[#3B82F6]/12 to-transparent",
    bottomClass: "bg-[#02032b]",
  },
  {
    number: "04",
    title: "Confirmed outcomes",
    detail: "Included only where verified and approved for publication.",
    bgClass: "bg-[#059669]",
    topGlowClass:
      "from-[#6EE7B7]/40 via-[#34D399]/18 to-transparent",
    bottomClass: "bg-[#047857]",
  },
] as const;

function buildCollectionSchema() {
  const url = absoluteUrl("/case-studies");
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    url,
    name: pageTitle,
    description,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: caseStudies.map((study, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/case-studies/${study.id}`),
        name: `${study.client} — ${study.engagement}`,
      })),
    },
  };
}

export default function CaseStudiesPage() {
  return (
    <InteriorShell>
      <PageSchema
        path="/case-studies"
        title={pageTitle}
        description={description}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
        ]}
        faq={[...pageFaqs.caseStudies]}
      />
      <JsonLd data={buildCollectionSchema()} />

      <main id="main" className="bg-white text-base-content">
        {/* 1. Editorial Hero (55/45 split) */}
        <section
          aria-labelledby="case-studies-hero-heading"
          className="bg-white pt-16 pb-12 text-base-content md:pt-[100px] md:pb-16"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:items-start lg:gap-12">
              <h1
                id="case-studies-hero-heading"
                className="text-[clamp(2rem,1.15rem+2vw,3.1rem)] leading-[1.08] font-medium tracking-[-0.035em] text-[#05074d]"
              >
                What Business Challenges Has Upstegy{" "}
                <span className="font-serif-display italic">
                  Helped Address?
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
                    href="#case-study-library"
                    className="inline-flex min-h-[2.75rem] items-center justify-center rounded-[10px] border border-[#05074d]/25 px-5 py-2.5 text-sm font-normal text-[#05074d] transition-colors hover:border-[#05074d] hover:bg-[#f4f4f4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
                  >
                    Browse case studies
                  </Link>
                </div>
                <p className="mt-3.5 max-w-md text-left text-sm leading-[1.6] text-base-content/75 md:text-[0.9375rem]">
                  Upstegy’s client work spans business planning, e-commerce and
                  brand positioning, management systems, education, and
                  organisational development. These case studies summarise each
                  client’s situation, Upstegy’s role and the work completed,
                  with outcomes included only where verified and approved for
                  publication.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Case-study structure cards (4 semantic inner-curve cards) */}
        <section
          aria-labelledby="case-study-covers-heading"
          className="bg-white pb-12 md:pb-16"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <h2
              id="case-study-covers-heading"
              className="text-sm font-semibold tracking-[0.1em] text-[#05074d] uppercase"
            >
              What each case study covers
            </h2>

            <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {structureItems.map((item) => (
                <li key={item.number} className="h-full">
                  <article
                    className={`relative isolate flex h-full min-h-[19rem] flex-col justify-between gap-6 overflow-hidden rounded-3xl ${item.bgClass} text-white lg:min-h-[21rem]`}
                  >
                    <div
                      aria-hidden
                      className={`pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b ${item.topGlowClass}`}
                    />
                    <div className="relative z-10 flex flex-col gap-3 px-6 pt-6 md:px-7 md:pt-7">
                      <div className="flex w-full items-center justify-between gap-3">
                        <span className="rounded-full border border-white/35 px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.1em] text-white uppercase">
                          {item.number}
                        </span>
                        <BrandStar
                          size={20}
                          className="eyebrow-star brightness-0 invert"
                        />
                      </div>
                      <h3 className="text-[1.25rem] leading-[1.2] font-medium tracking-[-0.02em] text-white">
                        {item.title}
                      </h3>
                    </div>
                    <p
                      className={`inner-curve relative z-10 mt-auto w-full ${item.bottomClass} px-6 pt-10 pb-6 text-sm leading-[1.6] text-white/95 md:px-7 md:pb-7`}
                    >
                      {item.detail}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. Case-study library and filters */}
        <section
          id="case-study-library"
          aria-labelledby="case-study-library-heading"
          className="scroll-mt-24 bg-white py-16 md:py-24"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="max-w-2xl">
              <h2
                id="case-study-library-heading"
                className="text-[clamp(1.85rem,1.2rem+2vw,3.15rem)] leading-[1.08] font-medium tracking-[-0.025em] text-[#05074d]"
              >
                Browse client work{" "}
                <span className="font-serif-display italic">
                  by sector or service
                </span>
              </h2>
              <p className="mt-3 text-sm leading-[1.65] text-base-content/75 md:text-base">
                Six approved client engagements across consumer brands,
                operations, and education in India and the GCC.
              </p>
            </div>

            <CaseStudiesCatalog studies={caseStudies} />
          </div>
        </section>

        {/* 4. Case Studies FAQ */}
        <FaqSection
          items={pageFaqs.caseStudies}
          idPrefix="case-studies-faq"
          sectionId="case-study-faq"
          headingId="case-study-faq-heading"
        />

        {/* 5. Closing CTA */}
        <section
          aria-labelledby="case-studies-cta-heading"
          className="bg-white py-16 md:py-24"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="relative flex min-h-[22rem] items-center overflow-hidden rounded-3xl bg-black p-8 text-white md:min-h-[26rem] md:p-14">
              <Image
                src="/images/approach/approach-engage.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 90vw, 100vw"
                className="object-cover object-center"
                aria-hidden
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/78 to-black/25"
                aria-hidden
              />
              <div className="relative z-10 max-w-xl">
                <h2
                  id="case-studies-cta-heading"
                  className="text-[clamp(1.85rem,1.2rem+2vw,3rem)] leading-[1.08] font-medium tracking-[-0.03em] text-white"
                >
                  Facing a similar business challenge?
                </h2>
                <p className="mt-4 text-sm leading-[1.7] text-white/85 md:text-base">
                  Share the business issue or decision your team is working
                  through. Upstegy can discuss the context and whether its
                  advisory work is relevant.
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
