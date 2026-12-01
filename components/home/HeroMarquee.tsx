import { BrandStar } from "@/components/ui/BrandStar";

const PHRASES = [
  "Business and management consulting",
  "Based in Calicut, Kerala",
  "Advising businesses across India and the GCC",
];

function MarqueeTrack() {
  return (
    <div className="hero-marquee__track">
      {Array.from({ length: 2 }, (_, copy) => (
        <ul key={copy} className="hero-marquee__group" aria-hidden={copy === 1}>
          {PHRASES.map((phrase) => (
            <li key={`${copy}-${phrase}`} className="hero-marquee__item">
              <span className="hero-marquee__text">{phrase}</span>
              <BrandStar size={22} className="hero-marquee__star" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function HeroMarquee({ variant = "hero" }: { variant?: "hero" | "footer" }) {
  const isFooter = variant === "footer";

  return (
    <>
      <p className="sr-only">{PHRASES.join(". ")}</p>
      <div
        className={isFooter ? "hero-marquee hero-marquee--footer" : "hero-marquee"}
        data-hero-marquee
        style={
          isFooter
            ? { height: "52px" }
            : { height: "var(--hero-marquee-height, 72px)" }
        }
      >
        <MarqueeTrack />
      </div>
    </>
  );
}
