import Image from "next/image";
import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import {
  sectorsWeServe,
  sectorsWeServeEyebrow,
  sectorsWeServeIntro,
} from "@/lib/home-sections";

type SectorsWeServeSectionProps = {
  surface?: "muted" | "white";
  limit?: number;
  showViewAll?: boolean;
};

const topSectorIds = new Set([
  "real-estate",
  "education",
  "healthcare",
  "manufacturing",
]);

export function SectorsWeServeSection({
  surface = "muted",
  limit,
  showViewAll = false,
}: SectorsWeServeSectionProps) {
  const isWhite = surface === "white";
  const items = limit
    ? sectorsWeServe.filter((s) => topSectorIds.has(s.id)).slice(0, limit)
    : sectorsWeServe;
  const gridColsClass =
    limit === 4
      ? "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      : "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      id="sectors"
      className={`home-sectors ${isWhite ? "!bg-white" : ""}`}
      aria-labelledby="sectors-heading"
    >
      <div className="hero-fold-gutter mx-auto w-full">
        <div className="home-sectors__header" data-scroll-intro>
          <div>
            <SectionEyebrow
              className={isWhite ? undefined : "home-sectors__eyebrow"}
              style={{ backgroundColor: isWhite ? "#f4f4f4" : "#e4e4e4" }}
            >
              {sectorsWeServeEyebrow}
            </SectionEyebrow>
            <h2
              id="sectors-heading"
              className="home-section-heading home-section-heading--sectors text-base-content"
            >
              <span className="home-section-heading__line">
                Which Sectors Does
              </span>
              <span className="home-section-heading__line font-serif-display italic">
                Upstegy Work With?
              </span>
            </h2>
          </div>

          <p className="home-section-intro-right home-sectors__intro">
            {sectorsWeServeIntro}
          </p>
        </div>

        <ul data-scroll-stagger className={gridColsClass}>
          {items.map((sector) => (
            <li key={sector.id} data-scroll-item className="flex">
              <Link
                href="/industries"
                aria-label={`${sector.title} — ${sector.summary}`}
                className="group relative flex min-h-[16rem] w-full flex-col justify-end overflow-hidden rounded-xl bg-[#05074d] p-5 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff] lg:min-h-[18.5rem]"
              >
                <Image
                  src={sector.imageSrc}
                  alt={sector.title}
                  fill
                  sizes={
                    limit === 4
                      ? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  }
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/35 to-transparent"
                  aria-hidden
                />

                <div className="relative z-10 flex items-end justify-between gap-3">
                  <h3 className="text-base leading-[1.25] font-medium tracking-[-0.015em] text-white lg:text-[1.0625rem]">
                    {sector.title}
                  </h3>
                  <span
                    className="card-arrow-circle inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white/15 text-white backdrop-blur-sm transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#05074d]"
                    aria-hidden
                  >
                    <span className="card-arrow-circle__stage">
                      <span className="card-arrow-circle__arrow card-arrow-circle__arrow--exit">
                        <HiArrowUpRight className="size-3.5" aria-hidden />
                      </span>
                      <span className="card-arrow-circle__arrow card-arrow-circle__arrow--enter">
                        <HiArrowUpRight className="size-3.5" aria-hidden />
                      </span>
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {showViewAll ? (
          <div className="mt-10 flex justify-start" data-scroll-intro>
            <SharpCtaButton
              href="/industries"
              label="View all"
              variant="navy"
              className="w-full sm:w-auto"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
