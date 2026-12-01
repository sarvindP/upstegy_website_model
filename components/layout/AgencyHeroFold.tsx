import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { HeroBackgroundMedia } from "@/components/home/HeroBackgroundMedia";
import { HeroMarquee } from "@/components/home/HeroMarquee";
import { HomeHeroHeadline } from "@/components/home/HomeHeroHeadline";
import { HomeHeroEntrance } from "@/components/motion/HomeHeroEntrance";
import { SiteHeader } from "@/components/layout/SiteHeader";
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
              "linear-gradient(to top, rgba(8, 10, 28, 0.94) 0%, rgba(8, 10, 28, 0.78) 22%, rgba(8, 10, 28, 0.42) 48%, rgba(8, 10, 28, 0.28) 72%, rgba(8, 10, 28, 0.34) 100%)",
          }}
          aria-hidden
        />
        <div className="hero-fold-shell relative z-[2] flex h-full min-h-0 w-full flex-col">
          <div className="hero-fold-content flex h-full min-h-0 flex-col justify-end">
            <div className="hero-fold-grid grid w-full items-end lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
              <div className="min-w-0">
                <HomeHeroHeadline />
              </div>
              <div className="flex w-full flex-col max-lg:mt-8 lg:w-[22rem] lg:max-w-none lg:items-end lg:pb-1">
                <p
                  className="hero-home-supporting text-white/90 lg:text-right"
                  data-hero-supporting
                >
                  {hero.supporting}
                </p>
                <div className="hero-fold-actions mt-5 flex flex-col gap-2.5 lg:w-max lg:flex-row lg:flex-wrap lg:items-center lg:justify-end">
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
                  <SharpCtaButton
                    href={hero.primaryCta.href as Route}
                    label={hero.primaryCta.label}
                    variant="surface"
                    className="w-full lg:w-auto"
                    data-hero-cta
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
        <HeroMarquee />
      </HomeHeroEntrance>
    </section>
  );
}
