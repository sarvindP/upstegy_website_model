import type { IconType } from "react-icons";
import {
  HiAcademicCap,
  HiLightBulb,
  HiMagnifyingGlassCircle,
  HiUserGroup,
} from "react-icons/hi2";
import { ApproachCardsReveal } from "@/components/motion/ApproachCardsReveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  engagementApproachIntro,
  engagementSteps,
  type EngagementStep,
} from "@/lib/home-sections";

const engagementStepIcons: Record<EngagementStep["id"], IconType> = {
  assess: HiMagnifyingGlassCircle,
  diagnose: HiLightBulb,
  engage: HiUserGroup,
  embed: HiAcademicCap,
};

const engagementStepIconColors: Record<EngagementStep["id"], string> = {
  assess: "text-[#263eff]",
  diagnose: "text-[#ea580c]",
  engage: "text-[#059669]",
  embed: "text-[#6d28d9]",
};

export function EngagementApproachSection() {
  return (
    <section
      id="approach"
      className="home-band-approach relative overflow-hidden bg-white py-[100px]"
      style={{ backgroundColor: "#ffffff" }}
    >
      <div className="hero-fold-gutter mx-auto w-full">
        <div className="relative grid items-end gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,24rem)] lg:gap-12">
          <div data-scroll-intro>
            <SectionEyebrow>Our engagement approach</SectionEyebrow>
            <h2 className="home-section-heading home-section-heading--engagement text-base-content">
              <span className="home-section-heading__line">
                How Does Upstegy Guide
              </span>
              <span className="home-section-heading__line font-serif-display italic">
                A Consulting Engagement?
              </span>
            </h2>
          </div>
          <p data-scroll-intro className="home-section-intro-right">
            {engagementApproachIntro}
          </p>
        </div>

        <ApproachCardsReveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {engagementSteps.map((step) => {
            const Icon = engagementStepIcons[step.id];
            const iconColorClass = engagementStepIconColors[step.id];

            return (
              <li key={step.id} data-approach-card className="flex">
                <article className="group flex min-h-[19rem] w-full flex-col justify-between rounded-3xl border border-base-300 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#05074d]/40">
                  <div data-approach-icon>
                    <Icon
                      className={`size-12 ${iconColorClass} transition-transform duration-300 group-hover:scale-105`}
                      aria-hidden
                    />
                  </div>

                  <div data-approach-copy className="mt-10">
                    <h3 className="text-[clamp(1.35rem,1.15rem+0.45vw,1.65rem)] leading-[1.15] font-medium tracking-[-0.025em] text-[#05074d]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.6] text-base-content/70">
                      {step.summary}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ApproachCardsReveal>
      </div>
    </section>
  );
}
