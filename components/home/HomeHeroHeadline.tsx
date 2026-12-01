import { siteConfig } from "@/lib/site-config";

/** Hero H1 — three lines on desktop; italic serif on the closing phrase. */
export function HomeHeroHeadline() {
  const { headline } = siteConfig.hero;

  return (
    <h1 className="hero-home-headline text-white">
      <span className="hero-headline-line hero-headline-line--desktop">
        {headline.lineOne}
      </span>
      <span className="hero-headline-line hero-headline-line--desktop">
        {headline.lineTwo}
      </span>
      <span className="hero-headline-line hero-headline-line--desktop">
        {headline.lineThreeLead}{" "}
        <span className="hero-headline-emphasis font-serif-display italic">
          {headline.lineThreeEmphasis}
        </span>
      </span>
    </h1>
  );
}