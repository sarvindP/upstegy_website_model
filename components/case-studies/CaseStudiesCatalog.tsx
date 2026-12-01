"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { HiXMark } from "react-icons/hi2";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import type { CaseStudyItem } from "@/lib/case-studies";

type CaseStudiesCatalogProps = {
  studies: readonly CaseStudyItem[];
};

export function CaseStudiesCatalog({ studies }: CaseStudiesCatalogProps) {
  const [selectedSector, setSelectedSector] = useState<string>("All");
  const [selectedService, setSelectedService] = useState<string>("All");

  const sectors = useMemo(
    () => ["All", ...Array.from(new Set(studies.map((s) => s.sector)))],
    [studies],
  );

  const services = useMemo(
    () => [
      "All",
      ...Array.from(new Set(studies.flatMap((s) => s.relatedServices))),
    ],
    [studies],
  );

  const hasActiveFilter =
    selectedSector !== "All" || selectedService !== "All";

  const filteredStudies = useMemo(() => {
    return studies.filter((study) => {
      const matchesSector =
        selectedSector === "All" || study.sector === selectedSector;
      const matchesService =
        selectedService === "All" ||
        study.relatedServices.includes(selectedService);
      return matchesSector && matchesService;
    });
  }, [studies, selectedSector, selectedService]);

  const clearFilters = () => {
    setSelectedSector("All");
    setSelectedService("All");
  };

  return (
    <>
      {/* Accessible Filter Bar */}
      <div
        className="mt-8 flex flex-col gap-4 rounded-2xl border border-base-200 bg-[#f4f4f4] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between"
        role="region"
        aria-label="Filter case studies"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center lg:gap-5">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2.5">
            <label
              htmlFor="case-study-sector-filter"
              className="text-xs font-semibold tracking-[0.08em] text-[#05074d] uppercase"
            >
              Sector
            </label>
            <select
              id="case-study-sector-filter"
              value={selectedSector}
              onChange={(event) => setSelectedSector(event.target.value)}
              className="min-h-[2.5rem] cursor-pointer rounded-[10px] border border-base-300 bg-white px-3.5 py-2 text-sm font-normal text-[#05074d] outline-none focus-visible:border-[#263eff] focus-visible:ring-2 focus-visible:ring-[#263eff]/20"
            >
              {sectors.map((sector) => (
                <option key={sector} value={sector}>
                  {sector === "All" ? "All sectors" : sector}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2.5">
            <label
              htmlFor="case-study-service-filter"
              className="text-xs font-semibold tracking-[0.08em] text-[#05074d] uppercase"
            >
              Service
            </label>
            <select
              id="case-study-service-filter"
              value={selectedService}
              onChange={(event) => setSelectedService(event.target.value)}
              className="min-h-[2.5rem] cursor-pointer rounded-[10px] border border-base-300 bg-white px-3.5 py-2 text-sm font-normal text-[#05074d] outline-none focus-visible:border-[#263eff] focus-visible:ring-2 focus-visible:ring-[#263eff]/20"
            >
              {services.map((service) => (
                <option key={service} value={service}>
                  {service === "All" ? "All services" : service}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
          <p className="text-xs font-medium text-base-content/70" aria-live="polite">
            Showing {filteredStudies.length} of {studies.length} case studies
          </p>
          {hasActiveFilter ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex min-h-[2.25rem] cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#05074d]/20 bg-white px-3.5 py-1.5 text-xs font-medium text-[#05074d] transition-colors hover:border-[#05074d] hover:bg-[#05074d] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
            >
              <HiXMark className="size-3.5" aria-hidden />
              <span>Clear filters</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Case-Study Cards (Reserved Image Area + Separate Text Area) */}
      {filteredStudies.length === 0 ? (
        <div className="mt-10 rounded-3xl bg-[#f4f4f4] p-10 text-center">
          <p className="text-base text-base-content/80">
            No case studies match that sector and service combination.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 inline-flex min-h-[2.5rem] cursor-pointer items-center justify-center rounded-[10px] bg-[#05074d] px-5 py-2 text-sm font-normal text-white transition-colors hover:bg-[#03043a]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStudies.map((study) => (
            <li key={study.id} className="flex">
              <article className="flex h-full w-full flex-col overflow-hidden rounded-3xl border border-base-200 bg-[#f4f4f4] p-2">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#e4e4e4]">
                  <Image
                    src={study.imageSrc}
                    alt={study.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                    className={`object-cover ${study.imagePosition}`}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between px-3 pt-4 pb-3 md:px-4 md:pt-5 md:pb-4">
                  <div>
                    <p className="font-sans text-xs font-medium tracking-normal text-black">
                      {study.sector} · {study.engagement}
                    </p>
                    <h3 className="mt-2.5 text-xl leading-[1.2] font-medium tracking-[-0.02em] text-[#05074d] md:text-[1.375rem]">
                      {study.client}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.65] text-base-content/80">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-base-300/70 pt-5">
                    <p className="text-[0.6875rem] font-semibold tracking-[0.1em] text-base-content/60 uppercase">
                      Relevant services
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {study.relatedServices.map((service) => (
                        <li
                          key={service}
                          className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#05074d]"
                        >
                          {service}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5">
                      <SharpCtaButton
                        href={`/case-studies/${study.id}`}
                        label="Read case study"
                        variant="navy"
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
