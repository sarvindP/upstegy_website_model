import type { Route } from "next";

export type NavItem = {
  label: string;
  href: Route;
  /** Show a down-chevron in the header (e.g. mega-menu affordance). */
  showMenuChevron?: boolean;
};

/** Utility bar + footer links */
export const footerNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", showMenuChevron: true },
  { label: "Industries", href: "/industries", showMenuChevron: true },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Events & Gallery", href: "/events-gallery" },
  { label: "Contact", href: "/contact" },
];

/** Main header links (Prive is configured separately as accent link). */
export const mainNavLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", showMenuChevron: true },
  { label: "Industries", href: "/industries", showMenuChevron: true },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Events & Gallery", href: "/events-gallery" },
];

/** @deprecated Use footerNav */
export const primaryNav = footerNav;

export const ctaNav = {
  label: "Book a Call",
  href: "/contact" as Route,
};