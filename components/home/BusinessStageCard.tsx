import Image from "next/image";
import type { StageCard } from "@/lib/home-sections";

type BusinessStageCardProps = {
  stage: StageCard;
  /** LCP-friendly priority for the first visible cards in the row. */
  priority?: boolean;
};

export function BusinessStageCard({
  stage,
  priority = false,
}: BusinessStageCardProps) {
  return (
    <article className="flex w-full overflow-hidden rounded-3xl bg-[#f4f4f4]">
      <div className="grid w-full sm:grid-cols-[minmax(0,1fr)_12rem] sm:items-stretch lg:grid-cols-[minmax(0,1fr)_13.5rem]">
        <div className="flex flex-col justify-between p-6 sm:p-7">
          <div>
            <span className="mb-4 inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#05074d] px-2.5 text-[11px] font-semibold tracking-[0.08em] text-white">
              {stage.stageLabel}
            </span>

            <h3 className="text-[clamp(1.25rem,1.05rem+0.45vw,1.5rem)] leading-[1.2] font-medium tracking-[-0.025em] text-[#05074d]">
              {stage.title}
            </h3>

            <p className="mt-3 text-sm leading-[1.65] text-base-content/75">
              {stage.summary}
            </p>
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e5e7eb] sm:aspect-auto sm:h-full sm:min-h-[14rem] sm:rounded-l-3xl">
          <Image
            src={stage.imageSrc}
            alt={stage.imageAlt}
            fill
            sizes="(min-width: 1024px) 240px, (min-width: 640px) 192px, 100vw"
            className="object-cover object-center"
            preload={priority}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </article>
  );
}
