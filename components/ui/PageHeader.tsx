import { Hero } from "@/components/ui/Hero";
import type { Route } from "next";

type PageHeaderProps = {
  title: string;
  lead: string;
  answer?: string;
  primaryAction?: { label: string; href: Route };
};

/** Inner-page hero using the same hierarchy as the home Hero. */
export function PageHeader({
  title,
  lead,
  answer,
  primaryAction,
}: PageHeaderProps) {
  return (
    <Hero
      title={title}
      directAnswer={answer ?? lead}
      supporting={answer ? lead : undefined}
      primaryAction={primaryAction}
    />
  );
}