import type { CSSProperties, ReactNode } from "react";
import { ManagementToolCard } from "@/components/home/ManagementToolCard";
import { ServicesGridModal } from "@/components/services/ServicesGridModal";
import TrustedByAppPublishers from "@/src/sections/trusted-by-app-publishers/App.jsx";
import "@/src/sections/trusted-by-app-publishers/style.css";
import {
  HiOutlineArrowTrendingUp,
  HiOutlineBanknotes,
  HiOutlineChevronDoubleRight,
  HiOutlineClipboardDocumentCheck,
  HiOutlineDocumentChartBar,
  HiOutlineFlag,
  HiOutlinePresentationChartBar,
  HiOutlineSquares2X2,
  HiOutlineUserGroup,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import { managementTools } from "@/lib/home-sections";
import { serviceGroups } from "@/lib/services-data";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { siteConfig } from "@/lib/site-config";

function Band({
  id,
  className = "",
  style,
  children,
}: {
  id: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`py-14 md:py-20 ${className}`} style={style}>
      <div className="hero-fold-gutter mx-auto w-full">{children}</div>
    </section>
  );
}

export function ConsultingCapabilitiesSection() {
  return (
    <Band
      id="capabilities"
      className="home-band-capabilities relative overflow-hidden"
      style={{ backgroundColor: "#ffffff" }}
    >
      <div className="relative grid items-end gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,24rem)] lg:gap-12">
        <div data-scroll-intro>
          <SectionEyebrow
            tone="green"
            className="home-capabilities__eyebrow"
          >
            Services
          </SectionEyebrow>
          <h2 className="home-section-heading home-section-heading--capabilities text-base-content">
            How We <span className="font-serif-display italic">Help</span>
          </h2>
        </div>
        <p data-scroll-intro className="home-section-intro-right">
          Upstegy advises across the disciplines that determine how a business
          performs. Each engagement is defined by the decisions the company
          faces and the work management will take forward.
        </p>
      </div>

      <ServicesGridModal services={serviceGroups} />
    </Band>
  );
}

const managementToolVisuals: Record<
  (typeof managementTools)[number]["title"],
  {
    icon: typeof HiOutlinePresentationChartBar;
    accent: string;
  }
> = {
  "Business Performance Review": {
    icon: HiOutlinePresentationChartBar,
    accent: "var(--color-accent-cobalt)",
  },
  "CEO Management Dashboard": {
    icon: HiOutlineSquares2X2,
    accent: "var(--color-accent-tangerine)",
  },
  "Financial Health & Cash Flow Review": {
    icon: HiOutlineBanknotes,
    accent: "var(--color-accent-emerald)",
  },
  "Sales Effectiveness Review": {
    icon: HiOutlineArrowTrendingUp,
    accent: "var(--color-accent-violet)",
  },
  "Organisation Effectiveness Review": {
    icon: HiOutlineUserGroup,
    accent: "var(--color-accent-crimson)",
  },
  "Project Feasibility & DPR": {
    icon: HiOutlineDocumentChartBar,
    accent: "var(--color-accent-amber)",
  },
  "SOP & Process Maturity Review": {
    icon: HiOutlineClipboardDocumentCheck,
    accent: "var(--color-info)",
  },
  "Strategic Planning & KPI Framework": {
    icon: HiOutlineFlag,
    accent: "var(--color-agency-navy)",
  },
};

export function ManagementToolsSection() {
  return (
    <Band
      id="tools"
      className="home-band-tools relative bg-[#ffffff]"
      style={{ backgroundColor: "#ffffff" }}
    >
      <div className="home-tools-layout">
        <div data-scroll-intro className="home-tools-intro">
          <SectionEyebrow tone="green">Management tools</SectionEyebrow>
          <h2
            className="home-section-heading home-section-heading--tools text-base-content"
            aria-label="Management tools and business reviews"
          >
            <span className="home-section-heading__line">Management tools</span>
            <span className="home-section-heading__line home-section-heading__line--tail">
              <span>
                and{" "}
                <span className="font-serif-display italic text-agency-navy">
                  business reviews
                </span>
              </span>
              <HiOutlineChevronDoubleRight
                className="size-7 shrink-0 text-[#263EFF]"
                aria-hidden
              />
            </span>
          </h2>
        </div>

        <ul data-scroll-stagger className="home-tools-list w-full min-w-0">
          {managementTools.map((tool) => {
            const visual = managementToolVisuals[tool.title];
            const Icon = visual.icon;
            return (
              <li key={tool.title} data-scroll-item>
                <ManagementToolCard
                  title={tool.title}
                  summary={tool.summary}
                  accent={visual.accent}
                  icon={<Icon className="size-5" aria-hidden />}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </Band>
  );
}

export function HomePageSections() {
  const whatsapp = siteConfig.contact.phone.replace(/[^\d]/g, "");

  return (
    <>
      <div className="trusted-by-app-publishers-root">
        <TrustedByAppPublishers />
      </div>

      {whatsapp ? (
        <a
          href={`https://wa.me/${whatsapp}`}
          className="fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp className="size-7" aria-hidden />
        </a>
      ) : null}
    </>
  );
}
