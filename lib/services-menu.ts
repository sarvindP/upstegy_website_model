import type { Route } from "next";

export type ServicesMenuItem = {
  id: string;
  label: string;
  summary: string;
  href: Route;
};

/** Header dropdown — align with upstegy.com service lines. */
export const servicesMenuItems: ServicesMenuItem[] = [
  {
    id: "growth-strategy",
    label: "Growth Strategy",
    summary: "Priorities for new markets, product lines, and sharper focus.",
    href: "/services",
  },
  {
    id: "business-planning",
    label: "Business Planning & Roadmaps",
    summary: "Practical plans, milestones, and workflows your team can follow.",
    href: "/services",
  },
  {
    id: "market-insights",
    label: "Market & Competitive Insights",
    summary: "Understand your market and competitors for faster decisions.",
    href: "/services",
  },
  {
    id: "team-clarity",
    label: "Team & People Clarity",
    summary: "Org design, leadership alignment, and role clarity.",
    href: "/services",
  },
  {
    id: "digital-ops",
    label: "Digital & Operational Enablement",
    summary: "Tools and systems to streamline operations and visibility.",
    href: "/services",
  },
  {
    id: "execution-rhythm",
    label: "Execution & Operating Rhythm",
    summary: "Goals, weekly rituals, and accountability that adapts.",
    href: "/services",
  },
];