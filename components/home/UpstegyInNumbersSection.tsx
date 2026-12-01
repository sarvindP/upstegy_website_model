import Image from "next/image";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  upstegyNumbersBody,
  upstegyNumbersEyebrow,
  upstegyNumbersStats,
} from "@/lib/home-sections";

const statColorClasses = [
  "text-[#60A5FA]",
  "text-[#FB923C]",
  "text-[#34D399]",
  "text-[#A78BFA]",
] as const;

export function UpstegyInNumbersSection() {
  return (
    <section
      id="upstegy-in-numbers"
      className="home-numbers"
      aria-labelledby="upstegy-in-numbers-heading"
    >
      <div className="hero-fold-gutter mx-auto w-full">
        <div className="home-numbers__layout">
          <figure className="home-numbers__media" data-scroll-mask>
            <Image
              src="/images/corporate-learning.jpg"
              alt="Upstegy leadership speaking session with founders and business leaders"
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover object-center"
            />
          </figure>

          <div className="home-numbers__content" data-scroll-intro>
            <SectionEyebrow>{upstegyNumbersEyebrow}</SectionEyebrow>
            <h2
              id="upstegy-in-numbers-heading"
              className="home-numbers__heading text-white"
            >
              <span className="home-numbers__heading-line">
                What do these numbers tell you
              </span>
              <span className="home-numbers__heading-line font-serif-display italic text-[#eef3ff]">
                about Upstegy?
              </span>
            </h2>
            <p className="home-numbers__body">{upstegyNumbersBody}</p>

            <dl className="home-numbers__stats" data-scroll-stagger>
              {upstegyNumbersStats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="home-numbers__stat"
                  data-scroll-item
                >
                  <dt className="home-numbers__stat-label">{stat.label}</dt>
                  <dd
                    className={`home-numbers__stat-value ${statColorClasses[index % statColorClasses.length]}`}
                  >
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
