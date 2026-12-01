import type { Metadata } from "next";
import Link from "next/link";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { Section } from "@/components/ui/Section";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { createPageMetadata } from "@/lib/metadata";
import { PageSchema } from "@/lib/page-schema";
import { siteConfig } from "@/lib/site-config";

const description =
  "Draft terms of use for the Upstegy website covering permitted use, content ownership, inquiries, disclaimers, and contact details.";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Use",
  description,
  path: "/terms",
});

const termsSections = [
  {
    id: "operator-and-scope",
    label: "Website operator & scope",
    question: "Who operates this website and what do these terms cover?",
    directAnswer:
      "This website is operated by Upstegy, a business and management consulting practice based in Kozhikode (Calicut), Kerala, India, and these draft terms govern your use of the public website.",
  },
  {
    id: "acceptance-and-use",
    label: "Acceptance & permitted use",
    question: "What rules apply when you browse or use this website?",
    directAnswer:
      "By accessing this website, you agree to use it only for lawful informational and business-inquiry purposes and not to disrupt, scrape abusively, or interfere with the site.",
  },
  {
    id: "intellectual-property",
    label: "Content & branding ownership",
    question: "Who owns the website content, branding, and materials?",
    directAnswer:
      "Upstegy owns or licenses the text, brand marks, and visual assets published on this website, and you may not copy, republish, or use them commercially without written permission.",
  },
  {
    id: "information-and-availability",
    label: "Information accuracy & availability",
    question: "Is website information guaranteed to be complete or uninterrupted?",
    directAnswer:
      "Website pages describe Upstegy’s consulting practice for general information only and may be updated, changed, or temporarily unavailable without prior notice.",
  },
  {
    id: "inquiries-and-engagements",
    label: "Inquiries & consulting engagements",
    question: "Does submitting the contact form create a consulting engagement?",
    directAnswer:
      "No. Sending an inquiry through the contact form, email, phone, or WhatsApp does not create a client-advisor relationship or binding service commitment until a separate written agreement is signed.",
  },
  {
    id: "third-party-links",
    label: "Third-party links",
    question: "How do third-party websites and external links work?",
    directAnswer:
      "Links to external platforms such as Facebook, Instagram, or WhatsApp leave this website, and Upstegy is not responsible for their content, availability, or terms.",
  },
  {
    id: "disclaimers-and-liability",
    label: "Disclaimers & liability limits",
    question: "What disclaimers and limits of liability apply to this website?",
    directAnswer:
      "Website content is general business information rather than formal professional, financial, or legal advice, and specific warranty and liability terms require legal review before publication.",
  },
  {
    id: "changes-and-governing-law",
    label: "Updates & governing law",
    question: "How may these terms change and which law governs them?",
    directAnswer:
      "Upstegy may update these terms by posting a revised version on this page, while the governing jurisdiction and dispute-resolution rules remain subject to legal confirmation.",
  },
  {
    id: "contact-details",
    label: "Questions about these terms",
    question: "How can you contact Upstegy with questions about these terms?",
    directAnswer:
      "You can reach Upstegy by email at consult@upstegy.com or through the Contact page while formal legal-notice details are being finalized.",
  },
] as const;

export default function TermsOfUsePage() {
  const contactEmail = siteConfig.contact.email;

  return (
    <InteriorShell>
      <PageSchema
        path="/terms"
        title="Terms of Use"
        description={description}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Terms of Use", path: "/terms" },
        ]}
      />

      <main id="main">
        <Section className="pt-12 pb-16 md:pt-16 md:pb-24">
          <div className="mx-auto max-w-5xl">
            <header className="border-b border-base-300 pb-8 md:pb-10">
              <SectionEyebrow>Legal &amp; Terms</SectionEyebrow>
              <h1 className="type-hero mt-4 text-[#05074d]">Terms of Use</h1>
              <p className="mt-3 text-sm font-medium text-base-content/70">
                Last updated:{" "}
                <span className="rounded bg-[#f4f4f4] px-2 py-0.5 font-mono text-xs text-[#05074d]">
                  [Confirm effective date — draft pending legal review]
                </span>
              </p>
              <p className="type-lead mt-5 max-w-3xl text-base-content/85">
                These draft Terms of Use explain the rules for accessing and
                using the Upstegy website. Operational and legal placeholders
                marked below must be confirmed by Upstegy and reviewed by
                qualified legal counsel before publication.
              </p>
            </header>

            <div className="mt-10 grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
              <aside className="lg:sticky lg:top-24 lg:self-start">
                <nav
                  aria-label="Terms of use table of contents"
                  className="rounded-2xl border border-base-300 bg-[#f4f4f4] p-5"
                >
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#05074d] uppercase">
                    On this page
                  </p>
                  <ol className="mt-4 space-y-2.5 text-sm">
                    {termsSections.map((section, index) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          aria-label={`Jump to section ${index + 1}: ${section.label}`}
                          className="inline-flex items-baseline gap-2 rounded text-base-content/80 transition-colors hover:text-[#263eff] focus-visible:text-[#263eff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
                        >
                          <span className="font-mono text-xs text-[#263eff]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span>{section.label}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </aside>

              <article
                aria-label="Upstegy Terms of Use draft"
                className="max-w-[46rem] space-y-10 text-base leading-[1.75] text-base-content/85"
              >
                <div
                  role="note"
                  className="rounded-2xl border border-[#263eff]/25 bg-[#f4f4f4] p-5 text-sm leading-relaxed text-[#05074d]"
                >
                  <strong className="font-semibold">
                    Draft notice [Legal review required]:
                  </strong>{" "}
                  This page is a working draft aligned to Upstegy&apos;s
                  current website features. It does not constitute legal advice
                  and is not ready for publication until all placeholders and
                  legal terms are confirmed by qualified counsel.
                </div>

                <section
                  id="operator-and-scope"
                  aria-labelledby="operator-and-scope-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="operator-and-scope-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {termsSections[0].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {termsSections[0].directAnswer}
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5">
                    <li>
                      <strong>Operator:</strong> {siteConfig.businessName}{" "}
                      <span className="font-mono text-xs text-[#263eff]">
                        [Confirm legal entity name]
                      </span>
                    </li>
                    <li>
                      <strong>Location:</strong> Kozhikode (Calicut), Kerala,
                      India{" "}
                      <span className="font-mono text-xs text-[#263eff]">
                        [Confirm registered office address]
                      </span>
                    </li>
                    <li>
                      <strong>Privacy notice:</strong> Personal information
                      submitted through this site is addressed in our{" "}
                      <Link
                        href="/privacy-policy"
                        className="text-[#263eff] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </li>
                  </ul>
                </section>

                <section
                  id="acceptance-and-use"
                  aria-labelledby="acceptance-and-use-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="acceptance-and-use-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {termsSections[1].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {termsSections[1].directAnswer}
                  </p>
                  <p className="mt-3">
                    You agree not to attempt unauthorized access to the website
                    or its hosting infrastructure, introduce malicious code, or
                    use automated tools to extract content in a way that burdens
                    the service.{" "}
                    <span className="font-mono text-xs text-[#263eff]">
                      [Legal review required: confirm acceptable-use wording and
                      age/capacity terms]
                    </span>
                  </p>
                </section>

                <section
                  id="intellectual-property"
                  aria-labelledby="intellectual-property-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="intellectual-property-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {termsSections[2].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {termsSections[2].directAnswer}
                  </p>
                  <p className="mt-3">
                    All service descriptions, insights articles, logos,
                    typography treatments, and site copy belong to Upstegy or
                    their respective licensors. You may view and print pages for
                    internal evaluation of Upstegy&apos;s services, provided
                    attribution is kept intact.{" "}
                    <span className="font-mono text-xs text-[#263eff]">
                      [Confirm trademark &amp; third-party media licensing
                      rights]
                    </span>
                  </p>
                </section>

                <section
                  id="information-and-availability"
                  aria-labelledby="information-and-availability-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="information-and-availability-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {termsSections[3].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {termsSections[3].directAnswer}
                  </p>
                  <p className="mt-3">
                    While Upstegy aims to keep service overviews, insights, and
                    event listings accurate, we do not guarantee that every page
                    is error-free, current at all times, or continuously
                    available.
                  </p>
                </section>

                <section
                  id="inquiries-and-engagements"
                  aria-labelledby="inquiries-and-engagements-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="inquiries-and-engagements-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {termsSections[4].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {termsSections[4].directAnswer}
                  </p>
                  <p className="mt-3">
                    All consulting engagements are scoped in advance and
                    governed by a separate written engagement letter or
                    agreement specifying deliverables, timelines, fees, and
                    confidentiality terms. Please do not send confidential or
                    proprietary business records through the public contact form
                    before a formal engagement or NDA is in place.{" "}
                    <span className="font-mono text-xs text-[#263eff]">
                      [Confirm pre-engagement confidentiality wording]
                    </span>
                  </p>
                </section>

                <section
                  id="third-party-links"
                  aria-labelledby="third-party-links-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="third-party-links-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {termsSections[5].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {termsSections[5].directAnswer}
                  </p>
                  <p className="mt-3">
                    Your use of third-party services linked from this site is
                    subject to the terms and privacy policies of those
                    providers.
                  </p>
                </section>

                <section
                  id="disclaimers-and-liability"
                  aria-labelledby="disclaimers-and-liability-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="disclaimers-and-liability-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {termsSections[6].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {termsSections[6].directAnswer}
                  </p>
                  <p className="mt-3">
                    <span className="font-mono text-xs text-[#263eff]">
                      [Legal review required: confirm warranty disclaimers,
                      indemnity if any, and statutory liability caps]
                    </span>{" "}
                    Nothing on this public website should be relied upon as a
                    substitute for tailored advisory work under a signed
                    engagement, and nothing in these terms is intended to
                    exclude liability that cannot lawfully be excluded.
                  </p>
                </section>

                <section
                  id="changes-and-governing-law"
                  aria-labelledby="changes-and-governing-law-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="changes-and-governing-law-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {termsSections[7].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {termsSections[7].directAnswer}
                  </p>
                  <ul className="mt-3 list-disc space-y-2 pl-5">
                    <li>
                      <strong>Changes:</strong> We may modify or discontinue any
                      part of the website or revise these terms by updating the
                      effective date above.
                    </li>
                    <li>
                      <strong>Governing law &amp; disputes:</strong>{" "}
                      <span className="font-mono text-xs text-[#263eff]">
                        [Confirm governing law, venue, and dispute-resolution
                        process — legal review required]
                      </span>
                    </li>
                  </ul>
                </section>

                <section
                  id="contact-details"
                  aria-labelledby="contact-details-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="contact-details-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {termsSections[8].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {termsSections[8].directAnswer}
                  </p>
                  <p className="mt-4">
                    For questions about these Terms of Use, email{" "}
                    <a
                      href={`mailto:${contactEmail}`}
                      className="text-[#263eff] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
                    >
                      {contactEmail}
                    </a>{" "}
                    <span className="font-mono text-xs text-[#263eff]">
                      [Confirm dedicated legal notice contact]
                    </span>{" "}
                    or visit our{" "}
                    <Link
                      href="/contact"
                      className="text-[#263eff] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
                    >
                      Contact page
                    </Link>
                    .
                  </p>
                </section>
              </article>
            </div>
          </div>
        </Section>
      </main>
    </InteriorShell>
  );
}
