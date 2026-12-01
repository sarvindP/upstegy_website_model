import type { Metadata } from "next";
import { AboutUpstegySection } from "@/components/home/AboutUpstegySection";
import { BrandStatementSection } from "@/components/home/BrandStatementSection";
import { BrandStatementScrollReveal } from "@/components/motion/BrandStatementScrollReveal";
import { ClientTestimonialsSection } from "@/components/home/ClientTestimonialsSection";
import { ClientWorkSection } from "@/components/home/ClientWorkSection";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";
import { CorporateLearningSection } from "@/components/home/CorporateLearningSection";
import { EventsEngagementsSection } from "@/components/home/EventsEngagementsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { HomePageSections } from "@/components/home/HomePageSections";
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
      <div
        className="home-brand-statement-shell"
        style={{ backgroundColor: "#f4f4f4" }}
      >
        <BrandStatementScrollReveal>
          <BrandStatementSection />
        </BrandStatementScrollReveal>
      </div>

      <main id="main">
        <HomeScrollReveals>
          <AboutUpstegySection />
          <UpstegyInNumbersSection />
          <HomePageSections />
          <ClientWorkSection />
          <ClientTestimonialsSection />
          <CorporateLearningSection />
          <SectorsWeServeSection limit={4} showViewAll />
          <EventsEngagementsSection />
          <InsightsSection />
          <FaqSection />
          <ClosingCtaSection />
        </HomeScrollReveals>
      </main>
    </div>
  );
}
