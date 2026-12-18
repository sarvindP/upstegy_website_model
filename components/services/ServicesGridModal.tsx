"use client";

import type { Route } from "next";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  HiArrowUpRight,
  HiOutlineArrowTrendingUp,
  HiOutlineArrowsRightLeft,
  HiOutlineBanknotes,
  HiOutlineBuildingOffice2,
  HiOutlineChartBarSquare,
  HiOutlineCog6Tooth,
  HiOutlineDocumentChartBar,
  HiOutlineMegaphone,
  HiOutlineUserGroup,
} from "react-icons/hi2";
import type { ServiceDetailItem } from "@/lib/services-data";

export type ServiceModalItem = ServiceDetailItem;

type ServicesGridModalProps = {
  services: readonly ServiceDetailItem[];
};

const SERVICE_VISUALS: Record<string, { Icon: IconType; accent: string }> = {
  "corporate-strategy": { Icon: HiOutlineArrowTrendingUp, accent: "#263eff" },
  "business-planning": { Icon: HiOutlineDocumentChartBar, accent: "#05074d" },
  "finance-strategy": { Icon: HiOutlineBanknotes, accent: "#059669" },
  "operations-systems": { Icon: HiOutlineCog6Tooth, accent: "#ea580c" },
  "organisation-people": { Icon: HiOutlineUserGroup, accent: "#6d28d9" },
  "sales-market": { Icon: HiOutlineChartBarSquare, accent: "#263eff" },
  "brand-marketing": { Icon: HiOutlineMegaphone, accent: "#ea580c" },
  "family-business": { Icon: HiOutlineBuildingOffice2, accent: "#059669" },
  "ma-transaction": { Icon: HiOutlineArrowsRightLeft, accent: "#6d28d9" },
};

const FALLBACK_VISUAL: { Icon: IconType; accent: string } = {
  Icon: HiOutlineArrowTrendingUp,
  accent: "#263eff",
};

export function ServicesGridModal({ services }: ServicesGridModalProps) {
  return (
    <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => {
        const { Icon, accent } = SERVICE_VISUALS[service.id] ?? FALLBACK_VISUAL;

        return (
          <li key={service.id} id={service.id} className="scroll-mt-28">
            <Link
              href={`/services/${service.id}` as Route}
              className="service-grid-card group flex min-h-[10.5rem] w-full flex-col justify-between rounded-2xl border border-transparent bg-[#f4f4f4] p-6 transition-colors duration-250 hover:bg-[#E4E4E4] focus-visible:bg-[#E4E4E4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  style={{ backgroundColor: accent }}
                  className="inline-flex size-11 items-center justify-center rounded-xl text-white"
                  aria-hidden
                >
                  <Icon className="size-6" />
                </span>

                <span
                  className="service-grid-card__arrow inline-flex size-9 shrink-0 -translate-x-1 translate-y-1 items-center justify-center rounded-lg bg-white text-[#05074d] opacity-0 transition-all duration-250 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                  aria-hidden
                >
                  <HiArrowUpRight className="size-4" />
                </span>
              </div>

              <h3 className="mt-6 text-[1.0625rem] leading-[1.3] font-medium tracking-[-0.015em] text-[#05074d]">
                {service.title}
              </h3>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
