import type { IconType } from "react-icons";
import {
  HiAcademicCap,
  HiLightBulb,
  HiMagnifyingGlassCircle,
  HiUserGroup,
} from "react-icons/hi2";
import { ApproachStepCard } from "@/components/home/ApproachStepCard";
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

const engagementStepAccentHex: Record<EngagementStep["id"], string> = {
  assess: "#263eff",
  diagnose: "#ea580c",
  engage: "#059669",
  embed: "#6d28d9",
};

export function EngagementApproachSection() {
  return (
    <section
      id="approach"
      className="home-band-approach relative overflow-hidden bg-white py-14 md:py-20"
      style={{ backgroundColor: "#ffffff" }}
    >
      <div className="hero-fold-gutter mx-auto w-full">
        <div className="relative grid items-end gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,24rem)] lg:gap-12">
          <div data-scroll-intro>
            <SectionEyebrow tone="blue">Approach</SectionEyebrow>
            <h2 className="home-section-heading home-section-heading--engagement text-base-content">
              How we <span className="font-serif-display italic">work</span>
            </h2>
          </div>
          <p data-scroll-intro className="home-section-intro-right">
            {engagementApproachIntro}
          </p>
        </div>

        <ApproachCardsReveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {engagementSteps.map((step) => {
            const Icon = engagementStepIcons[step.id];
            const accentHex = engagementStepAccentHex[step.id];

            return (
              <li key={step.id} data-approach-card className="flex">
                <ApproachStepCard
                  accentColor={accentHex}
                  title={step.title}
                  summary={step.summary}
                  icon={<Icon className="size-12" aria-hidden />}
                />
              </li>
            );
          })}
        </ApproachCardsReveal>
      </div>
    </section>
  );
}
