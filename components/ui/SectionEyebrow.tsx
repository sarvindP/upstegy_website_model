import type { ComponentProps, ReactNode } from "react";

export type SectionEyebrowTone =
  | "default"
  | "blue"
  | "orange"
  | "green"
  | "violet";

type SectionEyebrowProps = Omit<ComponentProps<"p">, "children"> & {
  children: ReactNode;
  /** Visual color palette variant for the eyebrow pill. */
  tone?: SectionEyebrowTone;
  /** Extra classes on the brand star (e.g. disable rotation). */
  starClassName?: string;
};

export function SectionEyebrow({
  children,
  tone = "default",
  className = "",
  starClassName = "",
  ...rest
}: SectionEyebrowProps) {
  const toneClasses =
    tone === "default"
      ? ""
      : `section-eyebrow--solid section-eyebrow--${tone}`;

  return (
    <p
      className={`section-eyebrow ${toneClasses} ${className}`.trim()}
      {...rest}
    >
      <span className="section-eyebrow__label">{children}</span>
    </p>
  );
}
