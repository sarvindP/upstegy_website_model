import Image from "next/image";
import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { HeroBackgroundMedia } from "@/components/home/HeroBackgroundMedia";
import { HomeHeroHeadline } from "@/components/home/HomeHeroHeadline";
import { HomeHeroEntrance } from "@/components/motion/HomeHeroEntrance";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { clientTestimonials } from "@/lib/home-sections";
import { isOwnerPlaceholder, siteConfig } from "@/lib/site-config";
import type { Route } from "next";

/** Photo hero matching the Figma frame: overlay nav, split copy, navy ticker. */
export function AgencyHeroFold() {
  const { heroImage, heroVideo, hero } = siteConfig;
  const alt = isOwnerPlaceholder(heroImage.alt)
    ? "Leadership team in a strategy meeting"
    : heroImage.alt;

  return (
    <section className="relative w-full" aria-label="Introduction">
      <HomeHeroEntrance>
        <SiteHeader variant="overlay" compact heroGutter />
        <div className="hero-fold relative w-full overflow-hidden">
          <div className="absolute inset-0 z-0 overflow-hidden" data-hero-bg-media>
            <div className="absolute inset-0 will-change-transform" data-hero-bg-inner>
              <HeroBackgroundMedia
                videoSrc={heroVideo.src}
                posterSrc={heroVideo.poster}
                alt={alt}
              />
            </div>
          </div>
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(to top, rgba(5, 7, 24, 0.96) 0%, rgba(5, 7, 24, 0.86) 28%, rgba(5, 7, 24, 0.54) 54%, rgba(5, 7, 24, 0.34) 78%, rgba(5, 7, 24, 0.44) 100%)",
          }}
          aria-hidden
        />
        <div className="hero-fold-shell relative z-[2] flex min-h-0 w-full flex-1 flex-col">
          <div className="hero-fold-content flex min-h-0 flex-1 flex-col justify-end">
            <div className="hero-fold-grid grid w-full items-end lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
              <div className="flex min-w-0 flex-col items-start">
                <p className="hero-home-eyebrow" data-hero-eyebrow>
                  {hero.eyebrow}
                </p>
                <HomeHeroHeadline />
                <p
                  className="hero-home-supporting mt-4 text-white/95"
                  data-hero-supporting
                >
                  {hero.supporting}
                </p>
                <div className="hero-fold-actions mt-6 flex w-full flex-col gap-2.5 lg:w-max lg:flex-row lg:flex-wrap lg:items-center">
                  <SharpCtaButton
                    href={hero.primaryCta.href as Route}
                    label={hero.primaryCta.label}
                    variant="surface"
                    className="w-full lg:w-auto"
                    data-hero-cta
                  />
                  <Link
                    href={hero.secondaryCta.href as Route}
                    className="hero-btn-ghost w-full lg:w-auto"
                    data-hero-cta
                  >
                    <span className="hero-btn-ghost__label">
                      {hero.secondaryCta.label}
                    </span>
                    <span className="hero-btn-ghost__icon" aria-hidden>
                      <HiArrowUpRight className="size-4" />
                    </span>
                  </Link>
                </div>
              </div>

              <div
                className="flex items-center gap-3.5 max-lg:mt-4 lg:justify-end lg:pb-1"
                data-hero-cta
              >
                <p className="text-left text-xs leading-snug font-normal text-white/90 sm:text-sm lg:text-right">
                  <span className="block">Trusted by founders &amp; leaders</span>
                  <span className="block">across India and the GCC.</span>
                </p>
                <div className="flex shrink-0 items-center -space-x-2">
                  {clientTestimonials.slice(0, 3).map((item) =>
                    item.avatarSrc ? (
                      <div
                        key={item.id}
                        className="relative size-10 overflow-hidden rounded-full bg-white shadow-sm"
                      >
                        <Image
                          src={item.avatarSrc}
                          alt={item.author}
                          fill
                          sizes="40px"
                          className="object-cover object-top"
                        />
                      </div>
                    ) : null,
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </HomeHeroEntrance>
    </section>
  );
}
