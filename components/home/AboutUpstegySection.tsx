import Image from "next/image";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { siteConfig } from "@/lib/site-config";

const aboutCardImages = [
  "/images/PHOTO-2025-12-17-17-22-16.jpg",
  "/images/0ac98a57-b984-42a6-94b5-a4b319193139.JPG",
  "/images/PHOTO-2025-12-17-17-22-22.jpg",
] as const;

export function AboutUpstegySection() {
  const { about } = siteConfig;

  return (
    <section
      id="about-upstegy"
      className="home-about"
      aria-labelledby="about-upstegy-heading"
    >
      <div className="hero-fold-gutter mx-auto w-full">
        <div className="home-about__top" data-scroll-intro>
          <div>
            <SectionEyebrow
              className="home-about__eyebrow"
              style={{ backgroundColor: "#e4e4e4" }}
            >
              About Upstegy
            </SectionEyebrow>
            <h2
              id="about-upstegy-heading"
              className="home-section-heading home-section-heading--about text-base-content"
            >
              <span className="home-section-heading__line">
                Advisory Built Around
              </span>
              <span className="home-section-heading__line font-serif-display italic">
                How Your Business Operates
              </span>
            </h2>
          </div>

          <div className="home-about__lead-col">
            <p className="home-about__lead">
              Practical business and management consulting for founders and
              leadership teams.
            </p>
            <p className="home-about__body">{siteConfig.longDescription}</p>
            <div
              className="flex items-center -space-x-5 pt-1"
              aria-label="Client leadership community"
            >
              {[
                "/profile_persons/worldface-spanish-guy-white-background_53876-137665.avif",
                "/profile_persons/portrait-white-man-isolated_53876-40306.avif",
                "/profile_persons/casual-young-african-man-smiling-isolated-white_93675-128895.avif",
                "/profile_persons/closeup-young-female-professional-making-eye-contact-against-colored-background_662251-651.avif",
              ].map((src, index) => (
                <div
                  key={src}
                  className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-4 border-white bg-[#f4f4f4]"
                  style={{ width: 56, height: 56, zIndex: index + 1 }}
                >
                  <Image
                    src={src}
                    alt={`Upstegy client leader ${index + 1}`}
                    width={56}
                    height={56}
                    loading="eager"
                    unoptimized
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ))}
            </div>
            <div className="home-about__cta">
              <SharpCtaButton
                href="/about"
                label="Learn about Upstegy"
                variant="navy"
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        </div>

        <ul data-scroll-stagger className="home-about__values">
          {about.values.map((value, index) => {
            const imageSrc =
              aboutCardImages[index % aboutCardImages.length] ??
              "/images/approach/approach-assess.jpg";

            return (
              <li key={value.title} data-scroll-item>
                <article className="home-about__card">
                  <div className="home-about__card-media">
                    <Image
                      src={imageSrc}
                      alt={value.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="home-about__card-image object-cover"
                    />
                    <div className="home-about__card-scrim" aria-hidden />
                  </div>
                  <div className="home-about__card-content">
                    <h3 className="home-about__card-title">{value.title}</h3>
                    <p className="home-about__card-copy">{value.description}</p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
