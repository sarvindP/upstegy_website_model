import Link from "next/link";
import type { ComponentProps, CSSProperties } from "react";
import type { Route } from "next";
import { HiArrowUpRight } from "react-icons/hi2";

type SharpCtaButtonProps = {
  href: Route;
  label: string;
  variant?: "surface" | "navy" | "accent" | "stage-light";
  /** Icon tile + label ink for `accent` (e.g. stage card action color). */
  accentColor?: string;
  size?: "default" | "sm";
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

export function SharpCtaButton({
  href,
  label,
  variant = "surface",
  accentColor,
  size = "default",
  className = "",
  style,
  ...rest
}: SharpCtaButtonProps) {
  const sizeClass = size === "sm" ? "btn-sharp--sm" : "";
  const accentStyle =
    variant === "accent" && accentColor
      ? ({
          ...style,
          "--sharp-cta-accent": accentColor,
        } as CSSProperties)
      : style;

  return (
    <Link
      href={href}
      className={`btn btn-sharp btn-sharp--${variant} ${sizeClass} ${className}`.trim()}
      style={accentStyle}
      {...rest}
    >
      <span className="btn-sharp__label">{label}</span>
      <span className="btn-sharp__icon" aria-hidden>
        <span className="btn-sharp__icon-stage">
          <span className="btn-sharp__arrow btn-sharp__arrow--exit">
            <HiArrowUpRight className="size-[1.125rem]" aria-hidden />
          </span>
          <span className="btn-sharp__arrow btn-sharp__arrow--enter" aria-hidden>
            <HiArrowUpRight className="size-[1.125rem]" aria-hidden />
          </span>
        </span>
      </span>
    </Link>
  );
}

export const BookACallButton = SharpCtaButton;