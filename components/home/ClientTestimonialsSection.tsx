"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { FaQuoteLeft } from "react-icons/fa6";
import { HiArrowLeft, HiArrowRight, HiStar } from "react-icons/hi2";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  clientTestimonials,
  clientTestimonialsEyebrow,
  clientTestimonialsIntro,
} from "@/lib/home-sections";

export function ClientTestimonialsSection() {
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
    const step = firstCard ? firstCard.offsetWidth + 20 : el.clientWidth * 0.75;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  return (
    <section
      id="testimonials"
      className="home-testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="home-testimonials__layout">
          <figure className="home-testimonials__media" data-scroll-mask>
            <Image
              src="/images/images.jpg"
              alt="Celebrating business team working with Upstegy"
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover object-center"
            />
            <div className="home-testimonials__media-scrim" aria-hidden />
            <figcaption className="home-testimonials__media-quote">
              <blockquote>
                “Clarity in strategy turns everyday decisions into lasting{" "}
                <span className="font-serif-display italic">momentum</span>.”
              </blockquote>
            </figcaption>
          </figure>

          <div className="home-testimonials__main">
            <div className="home-testimonials__intro" data-scroll-intro>
              <SectionEyebrow className="home-testimonials__eyebrow">
                {clientTestimonialsEyebrow}
              </SectionEyebrow>
              <h2
                id="testimonials-heading"
                className="home-testimonials__heading text-base-content"
              >
                <span className="home-testimonials__heading-line">
                  What Do Clients Value About
                </span>
                <span className="home-testimonials__heading-line font-serif-display italic">
                  Working With Upstegy?
                </span>
              </h2>
              <p className="home-testimonials__copy">
                {clientTestimonialsIntro}
              </p>
            </div>

            <div className="home-testimonials__carousel">
              <ul
                ref={trackRef}
                onScroll={syncControls}
                className="home-testimonials__track"
                data-scroll-stagger
              >
                {clientTestimonials.map((item) => (
                  <li
                    key={item.id}
                    data-scroll-item
                    className="home-testimonials__slide"
                  >
                    <article className="home-testimonials__card">
                      <div className="home-testimonials__card-top">
                        <FaQuoteLeft
                          className="home-testimonials__quote-icon"
                          aria-hidden
                        />
                        <div
                          className="home-testimonials__stars"
                          aria-label={`${item.rating} out of 5 stars`}
                        >
                          {Array.from({ length: item.rating }).map((_, idx) => (
                            <HiStar
                              key={idx}
                              className="size-4 text-[#f59e0b]"
                              aria-hidden
                            />
                          ))}
                        </div>
                      </div>

                      <p className="home-testimonials__quote">{item.quote}</p>

                      <div className="home-testimonials__author">
                        <span className="home-testimonials__avatar overflow-hidden">
                          {item.avatarSrc ? (
                            <Image
                              src={item.avatarSrc}
                              alt={item.author}
                              width={48}
                              height={48}
                              className="size-full object-cover object-top"
                            />
                          ) : (
                            <span aria-hidden>{item.initials}</span>
                          )}
                        </span>
                        <div className="home-testimonials__author-meta">
                          <p className="home-testimonials__author-name">
                            {item.author}
                          </p>
                          <p className="home-testimonials__author-role">
                            {item.role}
                          </p>
                          <p className="home-testimonials__author-company">
                            {item.company}
                          </p>
                        </div>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>

              <div
                className="home-testimonials__controls"
                role="group"
                aria-label="Testimonials slider controls"
              >
                <button
                  type="button"
                  className="home-events__nav-btn"
                  onClick={() => scrollByCard(-1)}
                  disabled={!canPrev}
                  aria-label="Previous testimonial"
                >
                  <HiArrowLeft className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  className="home-events__nav-btn"
                  onClick={() => scrollByCard(1)}
                  disabled={!canNext}
                  aria-label="Next testimonial"
                >
                  <HiArrowRight className="size-4" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
