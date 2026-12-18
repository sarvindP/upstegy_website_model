import type { Route } from "next";

export type IndustriesMenuItem = {
  id: string;
  label: string;
  summary: string;
  href: Route;
};

/** Header dropdown — 10 core sectors Upstegy advises across India and the GCC. */
export const industriesMenuItems: IndustriesMenuItem[] = [
  {
    id: "education",
    label: "Education Groups",
    summary: "Group roles, institutional reporting, and brand positioning.",
    href: "/industries#education" as Route,
  },
  {
    id: "consumer-brands-food",
    label: "Consumer & Food Brands",
    summary: "Channel margins, order systems, and brand positioning.",
    href: "/industries#consumer-brands-food" as Route,
  },
  {
    id: "manufacturing",
    label: "Manufacturing & Food",
    summary: "Inventory control, product costing, and shop-floor SOPs.",
    href: "/industries#manufacturing" as Route,
  },
  {
    id: "hospitality",
    label: "Hospitality & Restaurants",
    summary: "Food-cost control, staffing, and outlet profitability.",
    href: "/industries#hospitality" as Route,
  },
  {
    id: "wholesale-retail",
    label: "Wholesale & Retail",
    summary: "Stock turn, receivables discipline, and sales targets.",
    href: "/industries#wholesale-retail" as Route,
  },
  {
    id: "healthcare",
    label: "Healthcare & Wellness",
    summary: "Clinic expansion, staffing, and investor readiness.",
    href: "/industries#healthcare" as Route,
  },
  {
    id: "travel-tourism",
    label: "Travel & Tourism",
    summary: "Package margins, partner distribution, and GCC reach.",
    href: "/industries#travel-tourism" as Route,
  },
  {
    id: "technology",
    label: "Technology & Digital",
    summary: "Repeatable sales, pricing structure, and GTM execution.",
    href: "/industries#technology" as Route,
  },
  {
    id: "financial-professional-services",
    label: "Financial & Professional",
    summary: "Client acquisition, process discipline, and partner roles.",
    href: "/industries#financial-professional-services" as Route,
  },
  {
    id: "real-estate",
    label: "Real Estate & Construction",
    summary: "Sales pipelines, project cash flow, and delivery timelines.",
    href: "/industries#real-estate" as Route,
  },
];
