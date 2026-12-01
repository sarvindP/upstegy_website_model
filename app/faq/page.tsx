import type { Metadata } from "next";
import Link from "next/link";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { FaqList } from "@/components/content/FaqList";
import { Hero } from "@/components/ui/Hero";
import { QuestionSection } from "@/components/ui/QuestionSection";
import { Section } from "@/components/ui/Section";
import { createPageMetadata } from "@/lib/metadata";
import { PageSchema } from "@/lib/page-schema";
import { ctaNav } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";

const description =
  "Answers to common questions about Upstegy’s business consulting, client focus, and how to begin an engagement.";

export const metadata: Metadata = createPageMetadata({
  title: "FAQ",
  description,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <InteriorShell>
      <PageSchema
        path="/faq"
        title="FAQ"
        description={description}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ]}
        faq={siteConfig.faq}
      />

      <main id="main">
        <Section className="pt-12 md:pt-16">
          <Hero
            title="What should you know before you reach out?"
            directAnswer="Clear answers on what Upstegy advises on, how engagements run, and how to start."
            supporting={description}
            primaryAction={{ label: ctaNav.label, href: ctaNav.href }}
          />
        </Section>

        <QuestionSection
          id="questions"
          question="What do founders usually ask before starting?"
          directAnswer="Here are straight answers on our Calicut base, how we work across India and the GCC, and what happens on an initial strategy call."
        >
          <FaqList items={siteConfig.faq} variant="page" />
          <p className="type-body mt-8 text-base-content/80">
            <Link href="/contact" className="link link-primary font-medium">
              Still have questions? Contact us
            </Link>
          </p>
        </QuestionSection>
      </main>
    </InteriorShell>
  );
}
