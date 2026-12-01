import Image from "next/image";
import type { StageCard } from "@/lib/home-sections";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";

type BusinessStageCardProps = {
  stage: StageCard;
  /** LCP-friendly priority for the first visible card in the row. */
  priority?: boolean;
};

export function BusinessStageCard({ stage, priority = false }: BusinessStageCardProps) {
  return (
    <article className="home-stage-card group">
      <div className="home-stage-card__media">
        <Image
          src={stage.imageSrc}
          alt={stage.imageAlt}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="home-stage-card__image object-cover"
          preload={priority}
        />
      </div>
      <div className="home-stage-card__scrim" aria-hidden />
      <div className="home-stage-card__content">
        <h3 className="home-stage-card__title">{stage.title}</h3>
        <p className="home-stage-card__summary">{stage.summary}</p>
        <SharpCtaButton
          href={stage.href}
          label={stage.cta}
          variant="surface"
          size="sm"
          className="home-stage-card__cta relative z-[1] w-full"
        />
      </div>
    </article>
  );
}