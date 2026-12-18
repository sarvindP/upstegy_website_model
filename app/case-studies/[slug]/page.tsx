import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  HiArrowLeft,
  HiArrowUpRight,
  HiCheckCircle,
  HiExclamationTriangle,
  HiLightBulb,
} from "react-icons/hi2";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { caseStudies, getCaseStudyById } from "@/lib/case-studies";
import { createPageMetadata } from "@/lib/metadata";
import { PageSchema } from "@/lib/page-schema";

export function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyById(slug);

  if (!study) {
    return createPageMetadata({
      title: "Case Study Not Found",
      description: "Requested case study could not be found.",
      path: "/case-studies",
    });
  }

  return createPageMetadata({
    title: study.seoTitle,
    description: study.metaDescription,
    path: `/case-studies/${study.id}`,
  });
}

export default function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <InteriorShell>
      <Suspense fallback={<main id="main" className="min-h-[60vh] bg-white" />}>
        <CaseStudyDetailContent params={params} />
      </Suspense>
    </InteriorShell>
  );
}

async function CaseStudyDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyById(slug);

  if (!study) {
    notFound();
  }

  const otherStudies = caseStudies
    .filter((item) => item.id !== study.id)
    .slice(0, 3);

  return (
    <>
      <PageSchema
        path={`/case-studies/${study.id}`}
        title={`${study.seoTitle} | Upstegy`}
        description={study.metaDescription}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
          { name: study.client, path: `/case-studies/${study.id}` },
        ]}
      />

      <main id="main" className="bg-white text-base-content">
        {/* 1. Case Study Hero Image with Overlaid Header Details */}
        <section
          aria-labelledby="case-study-detail-heading"
          className="bg-white pt-10 pb-12 md:pt-12 md:pb-16"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="relative flex min-h-[26rem] w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#05074d] p-6 text-white md:min-h-[31rem] md:rounded-3xl md:p-10 lg:min-h-[34rem]">
              <Image
                src={study.imageSrc}
                alt={study.headline}
                fill
                sizes="(min-width: 1024px) 90vw, 100vw"
                className="object-cover object-center"
                priority
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/48 to-black/30"
              />

              {/* Top-left Back Link */}
              <div className="relative z-10 flex items-start justify-start">
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
                >
                  <HiArrowLeft className="size-4" aria-hidden />
                  <span>All case studies</span>
                </Link>
              </div>

              {/* Bottom: Left Client Details + Right Location/Timeline/Practice */}
              <div className="relative z-10 mt-auto grid gap-8 pt-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-white/80 uppercase">
                    {study.sector}
                  </p>
                  <h1
                    id="case-study-detail-heading"
                    className="mt-2.5 text-[clamp(1.85rem,1.2rem+2.1vw,3.15rem)] leading-[1.08] font-medium tracking-[-0.035em] text-white"
                  >
                    {study.headline}
                  </h1>
                </div>

                <div className="flex flex-col items-start lg:items-end">
                  <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:text-right">
                    <div>
                      <dt className="text-[0.6875rem] font-semibold tracking-[0.1em] text-white/65 uppercase">
                        Location
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-white">
                        {study.location}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[0.6875rem] font-semibold tracking-[0.1em] text-white/65 uppercase">
                        Engagement
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-white">
                        {study.engagement}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[0.6875rem] font-semibold tracking-[0.1em] text-white/65 uppercase">
                        Sector
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-white">
                        {study.sector}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Detailed Case Study Narrative + Deliverables Sidebar */}
        <section
          aria-label="Case study details"
          className="bg-white pb-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.9fr)] lg:items-start">
              <div className="space-y-10">
                <div className="border-t border-base-200 pt-8">
                  <h2 className="inline-flex items-center gap-2.5 rounded-xl bg-[#fff1f2] px-4 py-2 text-lg font-medium tracking-[-0.02em] text-[#9f1239] md:text-xl">
                    <HiExclamationTriangle
                      className="size-5 shrink-0 text-[#e11d48]"
                      aria-hidden
                    />
                    <span>The Situation</span>
                  </h2>
                  <p className="mt-4 text-base leading-[1.75] text-base-content/80">
                    {study.situation}
                  </p>
                </div>

                <div className="border-t border-base-200 pt-8">
                  <h2 className="inline-flex items-center gap-2.5 rounded-xl bg-[#eef2ff] px-4 py-2 text-lg font-medium tracking-[-0.02em] text-[#1e3a8a] md:text-xl">
                    <HiLightBulb
                      className="size-5 shrink-0 text-[#263eff]"
                      aria-hidden
                    />
                    <span>Upstegy’s Role</span>
                  </h2>
                  <p className="mt-4 text-base leading-[1.75] text-base-content/80">
                    {study.role}
                  </p>
                </div>

                <div className="border-t border-base-200 pt-8">
                  <h2 className="inline-flex items-center gap-2.5 rounded-xl bg-[#ecfdf5] px-4 py-2 text-lg font-medium tracking-[-0.02em] text-[#065f46] md:text-xl">
                    <HiCheckCircle
                      className="size-5 shrink-0 text-[#059669]"
                      aria-hidden
                    />
                    <span>Work Completed</span>
                  </h2>
                  <p className="mt-4 text-base leading-[1.75] font-medium text-[#05074d]">
                    {study.workCompleted}
                  </p>
                </div>
              </div>

              {/* Right Sidebar: Deliverables + Related Services + CTA */}
              <aside className="space-y-6 rounded-3xl bg-[#f4f4f4] p-7 md:p-8">
                {study.logoSrc ? (
                  <div className="border-b border-base-300/70 pb-5">
                    <Image
                      src={study.logoSrc}
                      alt={study.client}
                      width={study.logoWidth ?? 140}
                      height={study.logoHeight ?? 56}
                      className="h-9 w-auto max-w-[8rem] object-contain"
                    />
                  </div>
                ) : null}

                <div>
                  <h3 className="text-xs font-semibold tracking-[0.1em] text-base-content/60 uppercase">
                    Key Deliverables
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {study.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-[1.55] text-[#05074d]"
                      >
                        <HiCheckCircle
                          className="mt-0.5 size-4 shrink-0 text-[#059669]"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-base-300/70 pt-5">
                  <h3 className="text-xs font-semibold tracking-[0.1em] text-base-content/60 uppercase">
                    Related Services
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {study.relatedServices.map((service) => (
                      <Link
                        key={service}
                        href="/services"
                        className="rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-[#05074d] transition-colors hover:bg-[#05074d] hover:text-white"
                      >
                        {service}
                      </Link>
                    ))}
                  </div>
                </div>

                {study.relatedEvent ? (
                  <div className="border-t border-base-300/70 pt-5">
                    <h3 className="text-xs font-semibold tracking-[0.1em] text-base-content/60 uppercase">
                      Related Event
                    </h3>
                    <div className="mt-3">
                      <Link
                        href={study.relatedEvent.href as "/"}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#263eff] underline-offset-4 hover:underline"
                      >
                        <span>{study.relatedEvent.label}</span>
                        <HiArrowUpRight className="size-3.5" aria-hidden />
                      </Link>
                    </div>
                  </div>
                ) : null}

                <div className="border-t border-base-300/70 pt-5">
                  <p className="text-sm font-medium text-[#05074d]">
                    Facing a similar mandate in your business?
                  </p>
                  <div className="mt-4">
                    <SharpCtaButton
                      href="/contact"
                      label="Book a strategy call"
                      variant="navy"
                      className="w-full"
                    />
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 3. More Case Studies */}
        <section
          aria-labelledby="more-case-studies-heading"
          className="bg-[#f4f4f4] py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2
                id="more-case-studies-heading"
                className="text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.025em] text-[#05074d]"
              >
                More <span className="font-serif-display italic">Case Studies</span>
              </h2>
              <SharpCtaButton
                href="/case-studies"
                label="View all case studies"
                variant="navy"
                className="shrink-0 self-start sm:self-end"
              />
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {otherStudies.map((item) => (
                <Link
                  key={item.id}
                  href={`/case-studies/${item.id}`}
                  className="group relative flex min-h-[22rem] w-full flex-col justify-end overflow-hidden rounded-xl bg-[#05074d] p-6 text-left text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
                >
                  <Image
                    src={item.imageSrc}
                    alt={item.client}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/38 to-transparent"
                    aria-hidden
                  />

                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-xl leading-[1.2] font-medium tracking-[-0.02em] text-white">
                        {item.client}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80">
                        {item.summary}
                      </p>
                    </div>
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
      </main>
    </>
  );
}
