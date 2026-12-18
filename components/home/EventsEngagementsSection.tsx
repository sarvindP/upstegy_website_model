"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  HiArrowLeft,
  HiArrowRight,
  HiOutlineCalendarDays,
  HiOutlineMapPin,
} from "react-icons/hi2";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import {
  eventEngagementCards,
  eventsEngagementsEyebrow,
} from "@/lib/home-sections";

export function EventsEngagementsSection() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncControls = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    syncControls();
    window.addEventListener("resize", syncControls);
    return () => window.removeEventListener("resize", syncControls);
  }, [syncControls]);

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("li");
    const step = firstCard ? firstCard.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  return (
    <section
      id="events"
      className="home-events"
      aria-labelledby="events-heading"
    >
      <div className="hero-fold-gutter mx-auto w-full">
        <div className="home-events__header" data-scroll-intro>
          <div className="home-events__intro">
            <SectionEyebrow tone="green" className="home-events__eyebrow">
              {eventsEngagementsEyebrow}
            </SectionEyebrow>
            <h2
              id="events-heading"
              className="home-events__heading"
              style={{ maxWidth: "none" }}
            >
              <span className="home-events__heading-line">
                Events, training and
              </span>
              <span className="home-events__heading-line font-serif-display italic">
                consulting engagements
              </span>
            </h2>
          </div>
          <div className="home-events__cta">
            <SharpCtaButton
              href="/events-gallery"
              label="View events and gallery"
              variant="navy"
              className="w-full sm:w-auto"
            />
          </div>
        </div>

        <ul
          ref={trackRef}
          onScroll={syncControls}
          data-scroll-stagger
          className="home-events__grid"
        >
          {eventEngagementCards.map((event) => (
            <li key={event.id} data-scroll-item className="home-events__slide">
              <article
                className="home-events__card"
                data-status={event.status}
              >
                <div className="home-events__card-media">
                  <Image
                    src={event.imageSrc}
                    alt=""
                    fill
                    className="object-cover object-center"
                    sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                  <div className="home-events__card-scrim" aria-hidden />
                </div>
                <span
                  className={`home-events__badge home-events__badge--${event.status}`}
                >
                  {event.statusLabel}
                </span>
                <span className="home-events__category">{event.category}</span>
                <div className="home-events__card-foot">
                  <ul className="home-events__meta">
                    <li>
                      <HiOutlineMapPin className="size-3.5 shrink-0" aria-hidden />
                      <span>{event.location}</span>
                    </li>
                    <li>
                      <HiOutlineCalendarDays
                        className="size-3.5 shrink-0"
                        aria-hidden
                      />
                      <span>{event.date}</span>
                    </li>
                  </ul>
                  <h3 className="home-events__card-title">{event.title}</h3>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="home-events__controls" role="group" aria-label="Events slider controls">
          <button
            type="button"
            className="home-events__nav-btn"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Previous event"
          >
            <HiArrowLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            className="home-events__nav-btn"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Next event"
          >
            <HiArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
