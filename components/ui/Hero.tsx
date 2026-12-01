import Link from "next/link";
import type { Route } from "next";

type HeroAction = {
  label: string;
  href: Route;
  variant?: "primary" | "outline";
};

type HeroProps = {
  /** States what the page is about — one clear H1. */
  title: string;
  /** Concise direct answer immediately below the H1. */
  directAnswer: string;
  /** Optional supporting explanation. */
  supporting?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
};

export function Hero({
  title,
  directAnswer,
  supporting,
  primaryAction,
  secondaryAction,
}: HeroProps) {
  return (
    <header className="max-w-3xl">
      <h1 className="type-hero text-base-content">{title}</h1>
      <p className="type-lead mt-5">{directAnswer}</p>
      {supporting ? (
        <p className="type-body mt-3 max-w-2xl text-pretty text-base-content/80">{supporting}</p>
      ) : null}
      {primaryAction || secondaryAction ? (
        <div className="mt-8 flex flex-wrap gap-3">
          {primaryAction ? (
            <Link
              href={primaryAction.href}
              className={
                primaryAction.variant === "outline"
                  ? "btn btn-outline"
                  : "btn btn-primary"
              }
            >
              {primaryAction.label}
            </Link>
          ) : null}
          {secondaryAction ? (
            <Link
              href={secondaryAction.href}
              className={
                secondaryAction.variant === "outline"
                  ? "btn btn-outline"
                  : "btn btn-ghost"
              }
            >
              {secondaryAction.label}
            </Link>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}