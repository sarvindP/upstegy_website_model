import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  HiArrowLeft,
  HiArrowUpRight,
  HiCheckCircle,
} from "react-icons/hi2";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { ServicesGridModal } from "@/components/services/ServicesGridModal";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { createPageMetadata } from "@/lib/metadata";
import { PageSchema } from "@/lib/page-schema";
import { getServiceById, serviceGroups } from "@/lib/services-data";

export function generateStaticParams() {
  return serviceGroups.map((service) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceById(slug);

  if (!service) {
    return createPageMetadata({
      title: "Service Not Found",
      description: "Requested advisory service could not be found.",
      path: "/services",
    });
  }

  return createPageMetadata({
    title: service.title,
    description: service.overview,
    path: `/services/${service.id}`,
  });
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <InteriorShell>
      <Suspense fallback={<main id="main" className="min-h-[60vh] bg-white" />}>
        <ServiceDetailContent params={params} />
      </Suspense>
    </InteriorShell>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceById(slug);

  if (!service) {
    notFound();
  }

  const otherServices = serviceGroups
    .filter((item) => item.id !== service.id)
    .slice(0, 3);

  return (
    <>
      <PageSchema
        path={`/services/${service.id}`}
        title={`${service.title} | Upstegy`}
        description={service.overview}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.id}` },
        ]}
      />

      <main id="main" className="bg-white text-base-content">
        {/* 1. Service Detail Hero */}
        <section
          aria-labelledby="service-detail-heading"
          className="bg-white pt-10 pb-12 md:pt-12 md:pb-16"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="relative flex min-h-[24rem] w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#05074d] p-6 text-white md:min-h-[29rem] md:rounded-3xl md:p-10 lg:min-h-[32rem]">
              <Image
                src={service.imageSrc}
                alt={service.title}
                fill
                sizes="(min-width: 1024px) 90vw, 100vw"
                className="object-cover object-center"
                priority
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/50 to-black/28"
              />

              <div className="relative z-10 flex items-start justify-start">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
                >
                  <HiArrowLeft className="size-4" aria-hidden />
                  <span>All services</span>
                </Link>
              </div>

              <div className="relative z-10 mt-auto max-w-3xl pt-16">
                <p className="text-xs font-semibold tracking-[0.12em] text-white/80 uppercase">
                  Advisory Practice
                </p>
                <h1
                  id="service-detail-heading"
                  className="mt-2.5 text-[clamp(1.85rem,1.2rem+2.1vw,3.15rem)] leading-[1.08] font-medium tracking-[-0.035em] text-white"
                >
                  {service.title}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-[1.65] text-white/85 md:text-base">
                  {service.problemLine}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Overview, Narrative & Deliverables */}
        <section
          aria-label="Service details"
          className="bg-white pb-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.9fr)] lg:items-start">
              <div className="space-y-8">
                <div className="border-t border-base-200 pt-8">
                  <p className="text-lg leading-[1.6] font-medium text-[#05074d] md:text-xl">
                    {service.overview}
                  </p>
                  <div className="mt-6 space-y-4 text-base leading-[1.75] text-base-content/80">
                    {service.details.map((paragraph, index) => (
                      <p key={`${service.id}-detail-${index}`}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="space-y-6 rounded-3xl bg-[#f4f4f4] p-7 md:p-8">
                <div>
                  <h2 className="text-xs font-semibold tracking-[0.1em] text-base-content/60 uppercase">
                    Typical Outputs &amp; Deliverables
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {service.deliverables.map((item) => (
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
                  <p className="text-sm font-medium text-[#05074d]">
                    {service.ctaIntro}
                  </p>
                  <div className="mt-4 flex flex-col gap-3">
                    <SharpCtaButton
                      href="/contact"
                      label="Book a strategy call"
                      variant="navy"
                      className="w-full"
                    />
                    <Link
                      href="/contact"
                      className="inline-flex min-h-[2.5rem] items-center justify-center gap-1.5 rounded-[10px] border border-[#05074d]/20 bg-white px-4 py-2 text-xs font-medium text-[#05074d] transition-colors hover:border-[#05074d]"
                    >
                      <span>Send an enquiry</span>
                      <HiArrowUpRight className="size-3.5" aria-hidden />
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 3. Explore Other Services */}
        <section
          aria-labelledby="more-services-heading"
          className="bg-white pb-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full border-t border-base-200 pt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2
                id="more-services-heading"
                className="text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.025em] text-[#05074d]"
              >
                Explore Other{" "}
                <span className="font-serif-display italic">Services</span>
              </h2>
              <SharpCtaButton
                href="/services"
                label="View all services"
                variant="navy"
                className="shrink-0 self-start sm:self-end"
              />
            </div>

            <ServicesGridModal services={otherServices} />
          </div>
        </section>
      </main>
    </>
  );
}
