import type { CSSProperties } from "react";
import Image from "next/image";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { clientWorkCases, type ClientWorkCase } from "@/lib/home-sections";

function ClientWorkCard({ item }: { item: ClientWorkCase }) {
  return (
    <article
      className="relative flex h-full min-h-[16.5rem] w-full flex-col justify-between gap-10 overflow-hidden rounded-3xl bg-[#f4f4f4] p-6"
      style={{ backgroundColor: "#f4f4f4" } as CSSProperties}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="min-w-0 text-[clamp(1.15rem,1.02rem+0.35vw,1.35rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-[#1a1a1a]">
          {item.name}
        </h3>
        <div className="shrink-0 pt-1" aria-hidden>
          {item.logoSrc ? (
            <Image
              src={item.logoSrc}
              alt=""
              width={item.logoWidth ?? 601}
              height={item.logoHeight ?? 288}
              sizes="140px"
              className="h-9 w-auto max-w-[7.5rem] object-contain"
            />
          ) : (
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-bold tracking-[0.04em] uppercase"
              style={{ color: item.logoColor }}
            >
              {item.logoLabel}
            </span>
          )}
        </div>
      </div>

      <p className="mt-auto text-sm leading-[1.55] font-normal text-[#1a1a1a]/78">
        {item.summary}
      </p>
    </article>
  );
}

export function ClientWorkSection() {
  return (
    <section
      id="client-work"
      className="home-client-work"
      aria-labelledby="client-work-heading"
    >
      <div className="hero-fold-gutter mx-auto w-full">
        <div className="home-client-work__header" data-scroll-intro>
          <div className="home-client-work__intro">
            <SectionEyebrow>Client work</SectionEyebrow>
            <h2
              id="client-work-heading"
              className="home-section-heading home-section-heading--client-work text-base-content"
            >
              <span className="home-section-heading__line">
                What Business Challenges Has
              </span>
              <span className="home-section-heading__line">
                <span className="font-serif-display italic">Upstegy</span>{" "}
                Supported?
              </span>
            </h2>
          </div>
          <div className="home-client-work__cta">
            <SharpCtaButton
              href="/case-studies"
              label="View Case Studies"
              variant="navy"
              className="w-full sm:w-auto"
            />
          </div>
        </div>

        <ul
          data-scroll-stagger
          className="home-client-work__grid"
        >
          {clientWorkCases.map((item) => (
            <li key={item.id} data-scroll-item>
              <ClientWorkCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
