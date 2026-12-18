"use client";

import { useState } from "react";
import { HiMinus, HiPlus } from "react-icons/hi2";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { type FaqItem, siteConfig } from "@/lib/site-config";

type FaqSectionProps = {
  items?: readonly FaqItem[];
  idPrefix?: string;
  sectionId?: string;
  headingId?: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export function FaqSection({
  items = siteConfig.faq,
  idPrefix = "home-faq",
  sectionId = "faq",
  headingId = "home-faq-heading",
  ctaHref = "/contact",
  ctaLabel = "Book a strategy call",
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id={sectionId}
      className="home-faq"
      aria-labelledby={headingId}
    >
      <div className="hero-fold-gutter mx-auto w-full">
        <div className="home-faq__layout">
          <div className="home-faq__left" data-scroll-intro>
            <div className="home-faq__intro">
              <SectionEyebrow tone="orange" className="home-faq__eyebrow">
                FAQ
              </SectionEyebrow>
              <h2
                id={headingId}
                className="home-section-heading home-faq__heading text-base-content"
              >
                <span className="home-section-heading__line">
                  Frequently Asked
                </span>
                <span className="home-section-heading__line font-serif-display italic text-agency-navy">
                  Questions
                </span>
              </h2>
            </div>

            <div className="home-faq__contact">
              <h3 className="home-faq__contact-title">Still Have A Question?</h3>
              <p className="home-faq__contact-copy">
                Discuss this requirement with Upstegy.
              </p>
              <div className="home-faq__contact-cta">
                <SharpCtaButton
                  href={ctaHref}
                  label={ctaLabel}
                  variant="navy"
                  className="w-full sm:w-auto"
                />
              </div>
            </div>
          </div>

          <ul className="home-faq__list" data-scroll-stagger>
            {items.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${idPrefix}-panel-${index}`;
              const buttonId = `${idPrefix}-button-${index}`;
              const number = String(index + 1).padStart(2, "0");

              return (
                <li key={item.question} data-scroll-item>
                  <article
                    className={`home-faq__item ${
                      isOpen ? "home-faq__item--open" : ""
                    }`}
                  >
                    <button
                      id={buttonId}
                      type="button"
                      className="home-faq__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenIndex((prev) => (prev === index ? null : index))
                      }
                    >
                      <span className="home-faq__number">{number}</span>
                      <span className="home-faq__question">{item.question}</span>
                      <span className="home-faq__icon" aria-hidden>
                        {isOpen ? (
                          <HiMinus className="size-4" />
                        ) : (
                          <HiPlus className="size-4" />
                        )}
                      </span>
                    </button>

                    {isOpen ? (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="home-faq__panel"
                      >
                        <p className="home-faq__answer">{item.answer}</p>
                      </div>
                    ) : null}
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
