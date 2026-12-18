import type { Route } from "next";

export type ServicesMenuItem = {
  id: string;
  label: string;
  summary: string;
  href: Route;
};

/** Header dropdown — core advisory areas plus dedicated Corporate Learning & Management Tools pages. */
export const servicesMenuItems: ServicesMenuItem[] = [
  {
    id: "growth-strategy",
    label: "Corporate Strategy & Growth",
    summary: "Priorities for new markets, expansion options, and annual plans.",
    href: "/services#corporate-strategy" as Route,
  },
  {
    id: "finance-strategy",
    label: "Finance Strategy & Virtual CFO",
    summary: "Margins, cash flow, working capital, and monthly MIS packs.",
    href: "/services#finance-strategy" as Route,
  },
  {
    id: "operations-systems",
    label: "Operations, SOPs & People",
    summary: "Workflow mapping, SOP frameworks, role clarity, and KPIs.",
    href: "/services#operations-systems" as Route,
  },
  {
    id: "family-business",
    label: "Family Business & M&A",
    summary: "Governance, succession roadmaps, and transaction readiness.",
    href: "/services#family-business" as Route,
  },
  {
    id: "corporate-learning",
    label: "Corporate Learning",
    summary: "Sales training, team capability, and the LEAP leadership programme.",
    href: "/services#corporate-learning" as Route,
  },
  {
    id: "management-tools",
    label: "Management Tools",
    summary: "Structured reviews, CEO dashboards, and diagnostic frameworks.",
    href: "/services#tools" as Route,
  },
];
