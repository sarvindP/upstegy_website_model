"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HiArrowUpRight, HiXMark } from "react-icons/hi2";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { useLockBodyScroll } from "@/lib/use-lock-body-scroll";

export type IndustryModalItem = {
  id: string;
  number: string;
  shortLabel: string;
  cardTitle: string;
  minorTitle: string;
  heading: string;
  imageSrc: string;
  paragraphs: readonly string[];
  relatedWork?: readonly { label: string; href: "/case-studies" | "/insights" }[];
  relatedWorkLabel?: string;
  relatedServices: readonly string[];
  ctaIntro: string;
};

type IndustriesGridModalProps = {
  industries: readonly IndustryModalItem[];
};

export function IndustriesGridModal({ industries }: IndustriesGridModalProps) {
  const [selectedIndustry, setSelectedIndustry] =
    useState<IndustryModalItem | null>(null);

  useLockBodyScroll(Boolean(selectedIndustry));

  useEffect(() => {
    if (!selectedIndustry) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndustry(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedIndustry]);

  return (
    <>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry) => (
          <button
            key={industry.id}
            type="button"
            onClick={() => setSelectedIndustry(industry)}
            aria-label={`${industry.cardTitle} — ${industry.minorTitle}`}
            className="group relative flex min-h-[28rem] w-full cursor-pointer flex-col justify-end overflow-hidden rounded-xl bg-[#05074d] p-6 text-left text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff] lg:min-h-[31rem]"
          >
            <Image
              src={industry.imageSrc}
              alt={industry.cardTitle}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/38 to-transparent"
              aria-hidden
            />

            <div className="relative z-10 flex items-end justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-[clamp(1.25rem,1.1rem+0.4vw,1.5rem)] leading-[1.2] font-medium tracking-[-0.02em] text-white">
                  {industry.cardTitle}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/80">
                  {industry.minorTitle}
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
          </button>
        ))}
      </div>

      {selectedIndustry ? (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="industry-modal-title"
        >
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            aria-hidden
            onClick={() => setSelectedIndustry(null)}
          />

          <div
            data-lenis-prevent
            className="relative z-10 max-h-[90dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl bg-white text-base-content shadow-2xl"
          >
            <div className="relative h-52 w-full overflow-hidden bg-black sm:h-64">
              <Image
                src={selectedIndustry.imageSrc}
                alt={selectedIndustry.heading}
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
                aria-hidden
              />

              <button
                type="button"
                onClick={() => setSelectedIndustry(null)}
                aria-label="Close industry details"
                className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#05074d]"
              >
                <HiXMark className="size-5" aria-hidden />
              </button>

              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                <span className="inline-flex w-fit rounded-full border border-white/35 bg-transparent px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.1em] text-white uppercase">
                  {selectedIndustry.number} · {selectedIndustry.shortLabel}
                </span>
                <h3
                  id="industry-modal-title"
                  className="mt-3 text-[clamp(1.35rem,1.1rem+0.8vw,1.9rem)] leading-[1.18] font-medium tracking-[-0.025em] text-white"
                >
                  {selectedIndustry.heading}
                </h3>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="space-y-4 text-sm leading-[1.7] text-base-content/80 sm:text-base">
                {selectedIndustry.paragraphs.map((paragraph, index) => (
                  <p key={`${selectedIndustry.id}-modal-p-${index}`}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="border-t border-base-200 pt-5">
                <p className="text-[0.6875rem] font-semibold tracking-[0.1em] text-base-content/55 uppercase">
                  Related services
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedIndustry.relatedServices.map((service) => (
                    <Link
                      key={service}
                      href="/services"
                      onClick={() => setSelectedIndustry(null)}
                      className="rounded-full bg-[#f4f4f4] px-3.5 py-1.5 text-xs font-medium text-[#05074d] transition-colors hover:bg-[#05074d] hover:text-white"
                    >
                      {service}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-base-200 pt-5">
                <p className="text-sm font-medium text-[#05074d]">
                  {selectedIndustry.ctaIntro}
                </p>
                <SharpCtaButton
                  href="/book-a-strategy-call"
                  label="Book a strategy call"
                  variant="navy"
                  size="sm"
                  onClick={() => setSelectedIndustry(null)}
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
