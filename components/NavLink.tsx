import Link from "next/link";
import type { ComponentProps } from "react";
import type { Route } from "next";
import { HiChevronDown } from "react-icons/hi2";

type NavLinkProps = {
  href: Route;
  label: string;
  className?: string;
  /** Applied to both sliding label lines (e.g. Prive gradient). */
  labelClassName?: string;
  /** Tighter clip wrapper (e.g. Prive — no painted bar behind the label). */
  clipClassName?: string;
  showChevronDown?: boolean;
  chevronClassName?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

/** Matches `.type-nav` line-height (see app/globals.css). */
const navLineClass = "block leading-[var(--leading-nav)]";

export function NavLink({
  href,
  label,
  className = "",
  labelClassName = "",
  clipClassName = "",
  showChevronDown = false,
  chevronClassName = "",
  ...rest
}: NavLinkProps) {
  const labelClass = [navLineClass, labelClassName].filter(Boolean).join(" ");
  const clipClass = ["block overflow-hidden", clipClassName].filter(Boolean).join(" ");

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1 ${className}`.trim()}
      {...rest}
    >
      <span className={clipClass} style={{ height: "var(--leading-nav)" }}>
        <span className="relative block transition-transform duration-[350ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
          <span className={labelClass}>{label}</span>
          <span className={`absolute left-0 top-full ${labelClass}`} aria-hidden>
            {label}
          </span>
        </span>
      </span>
      {showChevronDown ? (
        <HiChevronDown
          className={`size-3.5 shrink-0 opacity-80 transition-transform duration-300 ease-out group-hover:translate-y-px ${chevronClassName}`.trim()}
          aria-hidden
        />
      ) : null}
    </Link>
  );
}