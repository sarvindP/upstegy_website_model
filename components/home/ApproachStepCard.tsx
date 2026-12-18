import type { CSSProperties, ReactNode } from "react";

type ApproachStepCardProps = {
  accentColor: string;
  icon: ReactNode;
  title: string;
  summary: string;
};

export function ApproachStepCard({
  accentColor,
  icon,
  title,
  summary,
}: ApproachStepCardProps) {
  return (
    <article
      style={{ "--approach-accent": accentColor } as CSSProperties}
      className="approach-ripple-card group relative flex min-h-[19rem] w-full flex-col justify-between overflow-hidden rounded-3xl border border-transparent bg-[#F4F4F4] p-7 transition-colors duration-200 hover:bg-[#E4E4E4] focus-within:bg-[#E4E4E4]"
    >
      <div
        data-approach-icon
        className="approach-ripple-card__icon relative z-10"
      >
        {icon}
      </div>

      <div data-approach-copy className="relative z-10 mt-10">
        <h3 className="approach-ripple-card__title text-[clamp(1.35rem,1.15rem+0.45vw,1.65rem)] leading-[1.15] font-medium tracking-[-0.025em]">
          {title}
        </h3>
        <p className="approach-ripple-card__summary mt-3 text-sm leading-[1.6]">
          {summary}
        </p>
      </div>
    </article>
  );
}
