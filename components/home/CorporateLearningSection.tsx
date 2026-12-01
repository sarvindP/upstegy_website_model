"use client";

import Image from "next/image";
import type { IconType } from "react-icons";
import {
  HiArrowTrendingUp,
  HiCog6Tooth,
  HiUserGroup,
} from "react-icons/hi2";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import {
  corporateLearningBody,
  corporateLearningEyebrow,
  corporateLearningThemes,
} from "@/lib/home-sections";

const CORPORATE_LEARNING_IMAGE = "/images/corporate-learning.jpg";

const themeVisuals: Array<{ icon: IconType; colorClass: string }> = [
  { icon: HiUserGroup, colorClass: "text-[#263eff]" },
  { icon: HiArrowTrendingUp, colorClass: "text-[#ea580c]" },
  { icon: HiCog6Tooth, colorClass: "text-[#059669]" },
];

function setWhiteEyebrow(node: HTMLParagraphElement | null) {
  node?.style.setProperty("background-color", "#fff", "important");
}

export function CorporateLearningSection() {
  return (
    <section
      id="corporate-learning"
      className="home-corporate-learning"
      aria-labelledby="corporate-learning-heading"
    >
      <style>{`
        @media (min-width: 768px) {
          section#corporate-learning .home-corporate-learning__visual {
            aspect-ratio: 4 / 5;
            height: auto;
          }
        }
      `}</style>
      <div className="hero-fold-gutter mx-auto w-full">
        <div
          className="home-corporate-learning__panel"
          style={{ marginLeft: "auto", marginRight: "auto" }}
        >
          <figure className="home-corporate-learning__visual" data-scroll-mask>
            <Image
              src={CORPORATE_LEARNING_IMAGE}
              alt="Illustrative photo of professionals working together around a table. Not an Upstegy client session."
              fill
              className="home-corporate-learning__image object-cover"
              sizes="(min-width: 1024px) 46vw, (min-width: 768px) 42vw, 100vw"
            />
          </figure>

          <div className="home-corporate-learning__content" data-scroll-intro>
            <SectionEyebrow
              ref={setWhiteEyebrow}
              className="home-corporate-learning__eyebrow"
              style={{ backgroundColor: "#fff" }}
            >
              {corporateLearningEyebrow}
            </SectionEyebrow>
            <h2
              id="corporate-learning-heading"
              className="home-corporate-learning__heading text-base-content"
            >
              <span className="home-corporate-learning__heading-line">
                How Does Upstegy Build
              </span>
              <span className="home-corporate-learning__heading-line font-serif-display italic">
                Leadership Capability?
              </span>
            </h2>
            <p className="home-corporate-learning__body">{corporateLearningBody}</p>
            <ul className="home-corporate-learning__themes">
              {corporateLearningThemes.map((theme, index) => {
                const { icon: Icon, colorClass } =
                  themeVisuals[index % themeVisuals.length];

                return (
                  <li key={theme} className="home-corporate-learning__theme">
                    <span
                      className="mb-2.5 inline-flex size-9 items-center justify-center rounded-lg bg-white/90 shadow-xs"
                      aria-hidden
                    >
                      <Icon className={`size-5 ${colorClass}`} />
                    </span>
                    <span className="block">{theme}</span>
                  </li>
                );
              })}
            </ul>
            <div className="home-corporate-learning__cta">
              <SharpCtaButton
                href="/contact"
                label="Discuss a learning programme"
                variant="navy"
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}