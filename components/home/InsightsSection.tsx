import Image from "next/image";
import Link from "next/link";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import {
  insightsPreviewItems,
  insightsSectionEyebrow,
} from "@/lib/home-sections";

export function InsightsSection() {
  const [featured, ...latest] = insightsPreviewItems;

  return (
    <section
      id="insights"
      className="home-insights"
      aria-labelledby="insights-heading"
    >
      <div className="hero-fold-gutter mx-auto w-full">
        <div className="home-insights__header" data-scroll-intro>
          <div>
            <SectionEyebrow>{insightsSectionEyebrow}</SectionEyebrow>
            <h2
              id="insights-heading"
              className="home-section-heading home-section-heading--insights text-base-content"
            >
              <span className="home-section-heading__line">
                Perspectives On Strategy,
              </span>
              <span className="home-section-heading__line font-serif-display italic">
                Governance And Execution
              </span>
            </h2>
          </div>
          <div className="home-insights__cta">
            <SharpCtaButton
              href="/insights"
              label="Explore all insights"
              variant="navy"
              className="w-full sm:w-auto"
            />
          </div>
        </div>

        <div className="home-insights__split" data-scroll-stagger>
          {featured ? (
            <article className="home-insights__featured" data-scroll-item>
              <Link
                href={featured.href}
                className="home-insights__featured-link"
              >
                <div className="home-insights__featured-media">
                  <Image
                    src={featured.imageSrc}
                    alt={featured.title}
                    fill
                    sizes="(min-width: 1024px) 52vw, 100vw"
                    className="home-insights__featured-image object-cover"
                  />
                  <div className="home-insights__featured-scrim" aria-hidden />
                </div>
                <div className="home-insights__featured-content">
                  <span className="home-insights__pill">
                    <span className="home-insights__pill-dot" aria-hidden />
                    <span>{featured.category}</span>
                  </span>
                  <h3 className="home-insights__featured-title">
                    {featured.title}
                  </h3>
                  <p className="home-insights__featured-meta">
                    {featured.readTime}
                  </p>
                </div>
              </Link>
            </article>
          ) : null}

          <div className="home-insights__latest" data-scroll-item>
            <h3 className="home-insights__latest-heading">Latest Insights</h3>
            <ul className="home-insights__latest-list">
              {latest.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="home-insights__thumb-card">
                    <span className="home-insights__thumb-media">
                      <Image
                        src={item.imageSrc}
                        alt=""
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    </span>
                    <span className="home-insights__thumb-body">
                      <span className="home-insights__thumb-title">
                        {item.title}
                      </span>
                      <span className="home-insights__thumb-meta">
                        {item.category} · {item.readTime}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
