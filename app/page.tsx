import type { Metadata } from "next";
import { BusinessStagesSection } from "@/components/home/BusinessStagesSection";
import { ClientTestimonialsSection } from "@/components/home/ClientTestimonialsSection";
import { ClientWorkSection } from "@/components/home/ClientWorkSection";
import { EngagementApproachSection } from "@/components/home/EngagementApproachSection";
import { EventsEngagementsSection } from "@/components/home/EventsEngagementsSection";
import { FaqSection } from "@/components/home/FaqSection";
import {
  ConsultingCapabilitiesSection,
  HomePageSections,
} from "@/components/home/HomePageSections";
import { IndiaGccConsultingSection } from "@/components/home/IndiaGccConsultingSection";
import { InsightsSection } from "@/components/home/InsightsSection";
import { SectorsWeServeSection } from "@/components/home/SectorsWeServeSection";
import { UpstegyInNumbersSection } from "@/components/home/UpstegyInNumbersSection";
import { HomeScrollReveals } from "@/components/motion/HomeScrollReveals";
import { AgencyHeroFold } from "@/components/layout/AgencyHeroFold";
import { PageSchema } from "@/lib/page-schema";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: siteConfig.defaultMetadataTitle,
};

export default function HomePage() {
  return (
    <div className="home-page-gutter">
      <PageSchema
        path="/"
        title="Home"
        description={siteConfig.shortDescription}
        breadcrumbs={[{ name: "Home", path: "/" }]}
        faq={[...siteConfig.faq]}
      />

      <AgencyHeroFold />

      <main id="main">
        <HomeScrollReveals>
          <UpstegyInNumbersSection />
          <BusinessStagesSection />
          <ConsultingCapabilitiesSection />
          <IndiaGccConsultingSection />
          <ClientWorkSection />
          <EngagementApproachSection />
          <SectorsWeServeSection limit={4} showViewAll />
          <HomePageSections />
          <EventsEngagementsSection />
          <ClientTestimonialsSection />
          <InsightsSection />
          <FaqSection />
        </HomeScrollReveals>
      </main>
    </div>
  );
}
