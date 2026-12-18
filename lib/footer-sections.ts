import type { Route } from "next";

export type FooterLink = {
  label: string;
  href?: Route;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

export const footerExploreLinks: FooterColumn = {
  title: "Explore",
  links: [
    { label: "About Upstegy", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Case Studies", href: "/insights" },
    { label: "Insights", href: "/insights" },
    { label: "Events & Gallery", href: "/events-gallery" },
    { label: "Contact", href: "/contact" },
  ],
};

export const footerServiceLinks: FooterColumn = {
  title: "Services",
  links: [
    { label: "Business Strategy", href: "/services" },
    { label: "Finance and Performance", href: "/services" },
    { label: "Operations and Systems", href: "/services" },
    { label: "Family Business Advisory", href: "/services" },
    { label: "M&A and Transactions", href: "/services" },
  ],
};

export const footerLegalLinks: FooterColumn = {
  title: "Legal",
  links: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms" },
  ],
};

export const footerLinkColumns: FooterColumn[] = [
  footerExploreLinks,
  footerServiceLinks,
  footerLegalLinks,
];
