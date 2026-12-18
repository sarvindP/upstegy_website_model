"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiArrowLeft, HiArrowRight, HiArrowUpRight } from "react-icons/hi2";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { clientWorkCases, type ClientWorkCase } from "@/lib/home-sections";

function ClientWorkCard({ item }: { item: ClientWorkCase }) {
  const cardBody = (
    <>
      <div className="home-client-work__card-body">
        <p className="home-client-work__summary">{item.summary}</p>

        <div className="home-client-work__card-footer">
          <div className="home-client-work__meta-copy">
            <h3 className="home-client-work__title">{item.name}</h3>
            <p className="home-client-work__category">{item.category}</p>
          </div>
        </div>
      </div>

      <div className="home-client-work__media">
        <Image
          src={item.imageSrc}
          alt={item.imageAlt}
          fill
          sizes="(min-width: 1024px) 340px, (min-width: 640px) 280px, 100vw"
          className={`home-client-work__media-image object-cover ${item.imagePosition ?? "object-center"}`}
        />

        <div className="home-client-work__media-overlay" aria-hidden />

        {item.href ? (
          <span className="home-client-work__arrow" aria-hidden>
            <HiArrowUpRight className="size-4" aria-hidden />
          </span>
        ) : null}

        <div className="home-client-work__logo">
          {item.logoSrc ? (
            <Image
              src={item.logoSrc}
              alt={`${item.name} logo`}
              width={item.logoWidth ?? 160}
              height={item.logoHeight ?? 64}
              className="home-client-work__logo-img"
            />
          ) : (
            <span
              className="home-client-work__logo-badge"
              style={{ backgroundColor: item.logoColor }}
              aria-label={`${item.name} mark`}
            >
              {item.logoLabel}
            </span>
          )}
        </div>
      </div>
    </>
  );

  if (item.href) {
    return (
      <Link href={item.href} className="home-client-work__card group">
        {cardBody}
      </Link>
    );
  }

  return <article className="home-client-work__card">{cardBody}</article>;
}

export function ClientWorkSection() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncControls = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    syncControls();
    window.addEventListener("resize", syncControls);
    return () => window.removeEventListener("resize", syncControls);
  }, [syncControls]);

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstSlide = track.querySelector<HTMLLIElement>(
      ".home-client-work__slide",
    );
    const step = firstSlide ? firstSlide.offsetWidth + 24 : 420;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section
      id="client-work"
      className="home-client-work"
      aria-labelledby="client-work-heading"
    >
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <clipPath
            id="client-work-diagonal-clip"
            clipPathUnits="objectBoundingBox"
          >
            <path d="M 0.22,0 L 1,0 L 1,1 L 0.06,1 Q 0,1 0.02,0.92 L 0.16,0.08 Q 0.18,0 0.22,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="home-client-work__container">
        <div className="home-client-work__header" data-scroll-intro>
          <div className="home-client-work__intro">
            <SectionEyebrow tone="violet" className="mb-4">
              Client work
            </SectionEyebrow>
            <h2 id="client-work-heading" className="home-client-work__heading">
              Select <span className="font-serif-display italic">client work</span>
            </h2>
          </div>

          <div className="home-client-work__actions">
            <SharpCtaButton
              href="/case-studies"
              label="View Case Studies"
              variant="navy"
              className="w-full sm:w-auto"
            />
          </div>
        </div>

        <ul
          ref={trackRef}
          onScroll={syncControls}
          data-scroll-stagger
          className="home-client-work__track"
        >
          {clientWorkCases.map((item) => (
            <li
              key={item.id}
              data-scroll-item
              className="home-client-work__slide"
            >
              <ClientWorkCard item={item} />
            </li>
          ))}
        </ul>

        <div
          className="home-client-work__nav"
          role="group"
          aria-label="Client work carousel controls"
        >
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Previous client work"
            className="home-client-work__nav-btn"
          >
            <HiArrowLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Next client work"
            className="home-client-work__nav-btn"
          >
            <HiArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
