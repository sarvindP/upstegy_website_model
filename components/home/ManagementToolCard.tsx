import type { CSSProperties, ReactNode } from "react";

type ManagementToolCardProps = {
  title: string;
  summary: string;
  accent: string;
  icon: ReactNode;
};

export function ManagementToolCard({
  title,
  summary,
  accent,
  icon,
}: ManagementToolCardProps) {
  return (
    <article
      className="home-fill-hover home-tool-card group relative isolate overflow-hidden"
      style={{ "--tool-accent": accent } as CSSProperties}
    >
      <div className="home-tool-card__title-group relative z-[1]">
        <span className="home-tool-card__icon" aria-hidden>
          {icon}
        </span>
        <h3 className="text-[clamp(1.05rem,0.95rem+0.45vw,1.22rem)] leading-snug font-medium tracking-[-0.02em] text-base-content transition-colors duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:text-white">
          {title}
        </h3>
      </div>
      <p className="home-tool-card__summary relative z-[1] text-sm leading-relaxed text-base-content/68 transition-colors duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:text-white/88">
        {summary}
      </p>
    </article>
  );
}
