import type { Metadata } from "next";
import {
  HiCalendarDays,
  HiChatBubbleLeftRight,
  HiClipboardDocumentList,
  HiClock,
  HiVideoCamera,
} from "react-icons/hi2";
import { StrategyCallForm } from "@/components/booking/StrategyCallForm";
import { FaqSection } from "@/components/home/FaqSection";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { bookingConfig } from "@/lib/booking-config";
import { createPageMetadata } from "@/lib/metadata";
import { pageFaqs } from "@/lib/page-faqs";
import { PageSchema } from "@/lib/page-schema";

const pageTitle = "Book a Business Strategy Call | Upstegy";
const description =
  "Book an initial strategy call with Upstegy to discuss your business priorities, growth plans or management challenges.";

const baseMetadata = createPageMetadata({
  title: "Book a Business Strategy Call",
  description,
  path: "/book-a-strategy-call",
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

export default function BookStrategyCallPage() {
  return (
    <InteriorShell>
      <PageSchema
        path="/book-a-strategy-call"
        title={pageTitle}
        description={description}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Book a strategy call", path: "/book-a-strategy-call" },
        ]}
        faq={[...pageFaqs.bookStrategyCall]}
      />

      <main id="main" className="bg-white text-base-content">
        {/* 1. Centered Hero & Step-by-Step Scheduler */}
        <section
          aria-labelledby="book-strategy-call-heading"
          className="bg-white pt-14 pb-14 md:pt-20 md:pb-20"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="mx-auto max-w-2xl text-center">
              <h1
                id="book-strategy-call-heading"
                className="text-[clamp(2.25rem,1.4rem+2.8vw,3.75rem)] leading-[1.06] font-medium tracking-[-0.035em] text-[#05074d]"
              >
                Book a{" "}
                <span className="font-serif-display italic">
                  strategy call
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-base leading-[1.7] text-base-content/75 md:text-[1.0625rem]">
                Use this call to introduce your business, describe the decision
                or issue you are considering and find out whether Upstegy’s
                advisory work is relevant to it. We welcome enquiries from
                businesses in India and the GCC.
              </p>
            </div>

            <div className="mt-10 md:mt-12">
              <StrategyCallForm />
            </div>
          </div>
        </section>

        {/* 3. What the Call Covers, What to Share & Booking Details */}
        <section
          aria-label="Call preparation and booking details"
          className="bg-white pb-16 md:pb-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="grid gap-5 lg:grid-cols-3">
              <article className="relative isolate flex h-full min-h-[21rem] flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-[#EA580C] text-white md:min-h-[23rem]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[#FDBA74]/45 via-[#FB923C]/20 to-transparent"
                />
                <div className="relative z-10 flex flex-col gap-3 px-7 pt-7 md:px-8 md:pt-8">
                  <div className="flex w-full items-center justify-between gap-3">
                    <span className="rounded-full border border-white/35 px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.1em] text-white uppercase">
                      01
                    </span>
                    <HiChatBubbleLeftRight
                      className="size-6 shrink-0 text-white"
                      aria-hidden
                    />
                  </div>
                  <h2 className="text-[1.35rem] leading-[1.2] font-medium tracking-[-0.02em] text-white">
                    What the call covers
                  </h2>
                </div>
                <p className="inner-curve relative z-10 mt-auto w-full bg-[#C2410C] px-7 pt-10 pb-7 text-sm leading-[1.65] text-white/95 md:px-8 md:pb-8">
                  We listen to the business issue, ask about the company’s
                  situation and objectives, and say plainly whether and how we
                  could help. If it makes sense to go further, we describe the
                  likely scope and the next step. If another type of adviser
                  would serve you better, we tell you that.
                </p>
              </article>

              <article className="relative isolate flex h-full min-h-[21rem] flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-[#263eff] text-white md:min-h-[23rem]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[#93C5FD]/45 via-[#60A5FA]/20 to-transparent"
                />
                <div className="relative z-10 flex flex-col gap-3 px-7 pt-7 md:px-8 md:pt-8">
                  <div className="flex w-full items-center justify-between gap-3">
                    <span className="rounded-full border border-white/35 px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.1em] text-white uppercase">
                      02
                    </span>
                    <HiClipboardDocumentList
                      className="size-6 shrink-0 text-white"
                      aria-hidden
                    />
                  </div>
                  <h2 className="text-[1.35rem] leading-[1.2] font-medium tracking-[-0.02em] text-white">
                    What to share beforehand
                  </h2>
                </div>
                <p className="inner-curve relative z-10 mt-auto w-full bg-[#1425B8] px-7 pt-10 pb-7 text-sm leading-[1.65] text-white/95 md:px-8 md:pb-8">
                  Company name, website, sector, location and a short
                  description of the matter you want to discuss. This lets the
                  Upstegy team prepare for the conversation.
                </p>
              </article>

              <article className="relative isolate flex h-full min-h-[21rem] flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-[#059669] text-white md:min-h-[23rem]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[#6EE7B7]/40 via-[#34D399]/18 to-transparent"
                />
                <div className="relative z-10 flex flex-col gap-3 px-7 pt-7 md:px-8 md:pt-8">
                  <div className="flex w-full items-center justify-between gap-3">
                    <span className="rounded-full border border-white/35 px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.1em] text-white uppercase">
                      03
                    </span>
                    <HiCalendarDays
                      className="size-6 shrink-0 text-white"
                      aria-hidden
                    />
                  </div>
                  <h2 className="text-[1.35rem] leading-[1.2] font-medium tracking-[-0.02em] text-white">
                    Booking details
                  </h2>
                </div>
                <dl className="inner-curve relative z-10 mt-auto w-full space-y-2.5 bg-[#047857] px-7 pt-10 pb-7 text-sm leading-[1.6] text-white/95 md:px-8 md:pb-8">
                  <div className="flex items-start gap-2.5">
                    <HiClock className="mt-1 size-4 shrink-0 text-white" aria-hidden />
                    <div>
                      <dt className="inline font-semibold text-white">
                        Duration:{" "}
                      </dt>
                      <dd className="inline">
                        {bookingConfig.callDurationMinutes} minutes (complimentary)
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <HiCalendarDays className="mt-1 size-4 shrink-0 text-white" aria-hidden />
                    <div>
                      <dt className="inline font-semibold text-white">
                        Availability:{" "}
                      </dt>
                      <dd className="inline">
                        Mon – Sat, 10:00 AM – 7:00 PM ({bookingConfig.businessTimeZone})
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <HiVideoCamera className="mt-1 size-4 shrink-0 text-white" aria-hidden />
                    <div>
                      <dt className="inline font-semibold text-white">
                        Format:{" "}
                      </dt>
                      <dd className="inline">
                        Video, phone, or in person at our Calicut office
                      </dd>
                    </div>
                  </div>
                </dl>
              </article>
            </div>
          </div>
        </section>

        <FaqSection
          items={pageFaqs.bookStrategyCall}
          idPrefix="book-call-faq"
          sectionId="book-call-faq"
          headingId="book-call-faq-heading"
          ctaHref="/contact"
          ctaLabel="Contact us"
        />
      </main>
    </InteriorShell>
  );
}
