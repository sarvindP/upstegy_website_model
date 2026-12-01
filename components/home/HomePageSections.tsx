import type { CSSProperties, ReactNode } from "react";
import { BusinessStageCard } from "@/components/home/BusinessStageCard";
import { CapabilityCard } from "@/components/home/CapabilityCard";
import { ClientLogoWall } from "@/components/home/ClientLogoWall";
import {
  HiOutlineArrowTrendingUp,
  HiOutlineBuildingLibrary,
  HiOutlineCalendarDays,
  HiOutlineChevronDoubleRight,
  HiOutlineCog6Tooth,
  HiOutlineLightBulb,
  HiOutlineMegaphone,
  HiOutlinePuzzlePiece,
  HiOutlineUserGroup,
  HiOutlineUsers,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import {
  businessStages,
  consultingCapabilities,
  managementTools,
} from "@/lib/home-sections";
import { EngagementApproachSection } from "@/components/home/EngagementApproachSection";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { siteConfig } from "@/lib/site-config";

const capabilityIcons = [
  HiOutlineLightBulb,
  HiOutlineCalendarDays,
  HiOutlineBuildingLibrary,
  HiOutlineCog6Tooth,
  HiOutlineUserGroup,
  HiOutlineArrowTrendingUp,
  HiOutlineMegaphone,
  HiOutlineUsers,
  HiOutlinePuzzlePiece,
];

const capabilityHoverImages = [
  "/images/corporate-learning.jpg",
  "/images/stages/stage-starting.jpg",
  "/images/stages/stage-growing.jpg",
  "/images/approach/approach-assess.jpg",
  "/images/approach/approach-engage.jpg",
  "/images/approach/approach-diagnose.jpg",
  "/images/images.jpg",
  "/images/stages/stage-family.jpg",
  "/images/stages/stage-transactions-placeholder.jpg",
] as const;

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
    <section id={id} className={`py-[100px] ${className}`} style={style}>
      <div className="hero-fold-gutter mx-auto w-full">{children}</div>
    </section>
  );
}

export function HomePageSections() {
  const whatsapp = siteConfig.contact.phone.replace(/[^\d]/g, "");

  return (
    <>
      <Band id="stages" style={{ backgroundColor: "#ffffff" }}>
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,22rem)] lg:gap-12">
          <div data-scroll-intro>
            <SectionEyebrow>Business stages</SectionEyebrow>
            <h2 className="home-section-heading home-section-heading--stages text-base-content">
              <span className="home-section-heading__line">What Stage Is Your</span>
              <span className="home-section-heading__line font-serif-display italic">
                Business In?
              </span>
            </h2>
          </div>
          <p
            data-scroll-intro
            className="home-section-intro-right home-section-intro-right--stages"
          >
            <span className="home-section-intro-right__line">
              Practical consulting for new ventures, growing firms, family
            </span>
            <span className="home-section-intro-right__line">
              businesses, and major transitions across India and the GCC.
            </span>
          </p>
        </div>

        <ul data-scroll-stagger className="home-stage-card-grid mt-10">
          {businessStages.map((stage) => (
            <li key={stage.id} data-scroll-item>
              <BusinessStageCard stage={stage} />
            </li>
          ))}
        </ul>
      </Band>

      <Band
        id="capabilities"
        className="home-band-capabilities relative overflow-hidden"
        style={{ backgroundColor: "#f4f4f4" }}
      >
        <div className="relative grid items-end gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,24rem)] lg:gap-12">
          <div data-scroll-intro>
            <SectionEyebrow
              className="home-capabilities__eyebrow"
              style={{ backgroundColor: "#e4e4e4" }}
            >
              Our services
            </SectionEyebrow>
            <h2 className="home-section-heading home-section-heading--capabilities text-base-content">
              <span className="home-section-heading__line">
                What Consulting Capabilities
              </span>
              <span className="home-section-heading__line">
                Does{" "}
                <span className="font-serif-display italic">Upstegy</span> Offer?
              </span>
            </h2>
          </div>
          <p
            data-scroll-intro
            className="home-section-intro-right"
          >
            Upstegy advises companies across Kerala, India, and the GCC on
            strategy, finance, operations, and governance, shaped around real
            management decisions.
          </p>
        </div>

        <ul
          data-scroll-stagger
          className="relative mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-3"
        >
          {consultingCapabilities.map((label, index) => {
            const Icon = capabilityIcons[index] ?? HiOutlineLightBulb;
            const bgImage =
              capabilityHoverImages[index % capabilityHoverImages.length];
            return (
              <li key={label} data-scroll-item>
                <CapabilityCard
                  label={label}
                  bgImage={bgImage}
                  icon={<Icon className="size-5" aria-hidden />}
                />
              </li>
            );
          })}
        </ul>
      </Band>

      <Band
        id="tools"
        className="home-band-tools relative bg-[#ffffff]"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="home-tools-layout">
          <div data-scroll-intro className="home-tools-intro">
            <SectionEyebrow>Management tools</SectionEyebrow>
            <h2
              className="home-section-heading home-section-heading--tools text-base-content"
              aria-label="What Management Tools Does Upstegy Provide?"
            >
              <span className="home-section-heading__line">What Management</span>
              <span className="home-section-heading__line">
                Tools Does{" "}
                <span className="font-serif-display italic text-agency-navy">
                  Upstegy
                </span>
              </span>
              <span className="home-section-heading__line home-section-heading__line--tail">
                <span>Provide?</span>
                <HiOutlineChevronDoubleRight
                  className="size-7 shrink-0 text-[#263EFF]"
                  aria-hidden
                />
              </span>
            </h2>
          </div>

          <ul data-scroll-stagger className="home-tools-list w-full min-w-0">
            {managementTools.map((tool) => (
              <li key={tool.title} data-scroll-item>
                <article className="home-fill-hover home-tool-card group relative overflow-hidden">
                  <h3 className="relative z-[1] text-[clamp(1.05rem,0.95rem+0.45vw,1.22rem)] leading-snug font-medium tracking-[-0.02em] text-base-content transition-colors duration-300 ease-out delay-75 group-hover:text-white">
                    {tool.title}
                  </h3>
                  <p className="relative z-[1] text-sm leading-relaxed text-base-content/68 transition-colors duration-300 ease-out delay-100 group-hover:text-white/88">
                    {tool.summary}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <EngagementApproachSection />

      <ClientLogoWall />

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
