import type { Metadata } from "next";
import Link from "next/link";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { Section } from "@/components/ui/Section";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { createPageMetadata } from "@/lib/metadata";
import { PageSchema } from "@/lib/page-schema";
import { siteConfig } from "@/lib/site-config";

const description =
  "Draft privacy policy for Upstegy explaining what information this website collects, how inquiries are handled, and who to contact.";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description,
  path: "/privacy-policy",
});

const policySections = [
  {
    id: "who-we-are",
    label: "Who we are & privacy contact",
    question: "Who operates this website and how can you contact us about privacy?",
    directAnswer:
      "This website is operated by Upstegy, a business and management consulting practice based in Kozhikode (Calicut), Kerala, India. Formal entity and privacy-contact details are pending final confirmation.",
  },
  {
    id: "information-we-collect",
    label: "Information we collect",
    question: "What personal information does this website collect?",
    directAnswer:
      "The website only asks for your name, email address, and message when you submit the contact form. Browsing other pages does not require submitting personal details.",
  },
  {
    id: "how-we-use-information",
    label: "How we use information",
    question: "Why and how does Upstegy use the information you submit?",
    directAnswer:
      "Information submitted through the contact form or sent directly by email or phone is used to review and respond to your inquiry or discuss a potential consulting engagement.",
  },
  {
    id: "cookies-and-analytics",
    label: "Cookies & analytics",
    question: "Does this website use cookies, analytics, or advertising trackers?",
    directAnswer:
      "The current website codebase does not include analytics scripts, advertising pixels, or a cookie-based tracking tool. Standard server or hosting logs may still be recorded by the hosting infrastructure.",
  },
  {
    id: "third-party-links-and-providers",
    label: "Service providers & external links",
    question: "When is information shared with service providers or third parties?",
    directAnswer:
      "Form submissions are only transmitted if a backend form endpoint is configured, and clicking external social media, email, or phone links connects you with those external services.",
  },
  {
    id: "retention-and-security",
    label: "Retention & security",
    question: "How long is inquiry information kept and how is it protected?",
    directAnswer:
      "Specific retention periods, backend storage locations, and technical security controls are not defined in the website frontend and must be confirmed before publication.",
  },
  {
    id: "your-rights-and-choices",
    label: "Your choices & legal rights",
    question: "What choices and privacy rights apply to your information?",
    directAnswer:
      "You may choose not to submit the contact form and reach out directly instead. Statutory rights and grievance procedures require legal review against applicable law.",
  },
  {
    id: "policy-changes",
    label: "Updates to this policy",
    question: "How will changes to this privacy policy be communicated?",
    directAnswer:
      "Any approved updates to this policy will be posted on this page with an updated effective date once finalized.",
  },
] as const;

export default function PrivacyPolicyPage() {
  const contactEmail = siteConfig.contact.email;

  return (
    <InteriorShell>
      <PageSchema
        path="/privacy-policy"
        title="Privacy Policy"
        description={description}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ]}
      />

      <main id="main">
        <Section className="pt-12 pb-16 md:pt-16 md:pb-24">
          <div className="mx-auto max-w-5xl">
            <header className="border-b border-base-300 pb-8 md:pb-10">
              <SectionEyebrow>Legal &amp; Privacy</SectionEyebrow>
              <h1 className="type-hero mt-4 text-[#05074d]">Privacy Policy</h1>
              <p className="mt-3 text-sm font-medium text-base-content/70">
                Last updated:{" "}
                <span className="rounded bg-[#f4f4f4] px-2 py-0.5 font-mono text-xs text-[#05074d]">
                  [CONFIRM EFFECTIVE DATE — DRAFT PENDING LEGAL REVIEW]
                </span>
              </p>
              <p className="type-lead mt-5 max-w-3xl text-base-content/85">
                This draft privacy policy explains what personal data this
                website currently collects, how inquiries are handled, and which
                operational and legal details still require confirmation and
                counsel review before publication.
              </p>
            </header>

            <div className="mt-10 grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
              <aside className="lg:sticky lg:top-24 lg:self-start">
                <nav
                  aria-label="Privacy policy table of contents"
                  className="rounded-2xl border border-base-300 bg-[#f4f4f4] p-5"
                >
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#05074d] uppercase">
                    On this page
                  </p>
                  <ol className="mt-4 space-y-2.5 text-sm">
                    {policySections.map((section, index) => (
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
                aria-label="Upstegy Privacy Policy draft"
                className="max-w-[46rem] space-y-10 text-base leading-[1.75] text-base-content/85"
              >
                <div
                  role="note"
                  className="rounded-2xl border border-[#263eff]/25 bg-[#f4f4f4] p-5 text-sm leading-relaxed text-[#05074d]"
                >
                  <strong className="font-semibold">
                    Draft notice [LEGAL REVIEW REQUIRED]:
                  </strong>{" "}
                  This document is a working draft prepared from an audit of the
                  website codebase. It is not legal advice and should not be
                  treated as final until Upstegy confirms all operational
                  placeholders and obtains qualified legal review.
                </div>

                <section
                  id="who-we-are"
                  aria-labelledby="who-we-are-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="who-we-are-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {policySections[0].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {policySections[0].directAnswer}
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5">
                    <li>
                      <strong>Practice name:</strong> {siteConfig.businessName}{" "}
                      <span className="font-mono text-xs text-[#263eff]">
                        [CONFIRM FULL REGISTERED LEGAL ENTITY NAME]
                      </span>
                    </li>
                    <li>
                      <strong>Location:</strong> Kozhikode (Calicut), Kerala,
                      India{" "}
                      <span className="font-mono text-xs text-[#263eff]">
                        [CONFIRM FULL REGISTERED STREET &amp; POSTAL ADDRESS]
                      </span>
                    </li>
                    <li>
                      <strong>General contact email:</strong>{" "}
                      <a
                        href={`mailto:${contactEmail}`}
                        className="text-[#263eff] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
                      >
                        {contactEmail}
                      </a>{" "}
                      <span className="font-mono text-xs text-[#263eff]">
                        [CONFIRM PRIVACY CONTACT / GRIEVANCE OFFICER]
                      </span>
                    </li>
                  </ul>
                </section>

                <section
                  id="information-we-collect"
                  aria-labelledby="information-we-collect-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="information-we-collect-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {policySections[1].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {policySections[1].directAnswer}
                  </p>
                  <p className="mt-3">
                    Based on the current website implementation, personal
                    information may be provided in the following ways:
                  </p>
                  <ul className="mt-3 list-disc space-y-2 pl-5">
                    <li>
                      <strong>Contact form on /contact:</strong> Collects your
                      name, email address, and message text. There is no
                      newsletter signup form, user account, or embedded booking
                      widget on the site.
                    </li>
                    <li>
                      <strong>Direct email or phone inquiries:</strong> If you
                      select the email or phone links in the header, Services
                      menu, Contact page, or footer, you share the information
                      you include in that email or call.
                    </li>
                    <li>
                      <strong>Server or hosting logs:</strong>{" "}
                      <span className="font-mono text-xs text-[#263eff]">
                        [CONFIRM HOSTING LOGS]
                      </span>{" "}
                      Standard web hosting infrastructure may automatically
                      record technical request data such as IP address, browser
                      type, and timestamps when pages are loaded.
                    </li>
                  </ul>
                </section>

                <section
                  id="how-we-use-information"
                  aria-labelledby="how-we-use-information-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="how-we-use-information-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {policySections[2].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {policySections[2].directAnswer}
                  </p>
                  <p className="mt-3">
                    In the current frontend implementation, the contact form
                    collects details solely to respond to your inquiry. Any
                    additional internal uses (such as CRM tracking, client
                    onboarding records, or legal compliance){" "}
                    <span className="font-mono text-xs text-[#263eff]">
                      [CONFIRM INTERNAL PURPOSES &amp; LAWFUL BASES — LEGAL REVIEW
                      REQUIRED]
                    </span>{" "}
                    must be confirmed before publication.
                  </p>
                </section>

                <section
                  id="cookies-and-analytics"
                  aria-labelledby="cookies-and-analytics-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="cookies-and-analytics-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {policySections[3].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {policySections[3].directAnswer}
                  </p>
                  <p className="mt-3">
                    No third-party analytics tags, advertising pixels, or
                    browser storage (`localStorage` or `sessionStorage`)
                    tracking mechanisms are configured in the site code. If
                    hosting, CDN, or future analytics tools set essential or
                    measurement cookies in production,{" "}
                    <span className="font-mono text-xs text-[#263eff]">
                      [CONFIRM PRODUCTION COOKIES &amp; ANALYTICS]
                    </span>{" "}
                    this section should be updated before launch.
                  </p>
                </section>

                <section
                  id="third-party-links-and-providers"
                  aria-labelledby="third-party-links-and-providers-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="third-party-links-and-providers-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {policySections[4].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {policySections[4].directAnswer}
                  </p>
                  <ul className="mt-3 list-disc space-y-2 pl-5">
                    <li>
                      <strong>Form delivery &amp; email/CRM providers:</strong>{" "}
                      When no backend endpoint is configured, the contact form
                      runs only client-side validation and does not transmit
                      data. When a production form endpoint is connected,{" "}
                      <span className="font-mono text-xs text-[#263eff]">
                        [CONFIRM FORM BACKEND, EMAIL &amp; HOSTING PROVIDERS]
                      </span>{" "}
                      submissions are sent to that provider.
                    </li>
                    <li>
                      <strong>External social media links:</strong> The site
                      links to Upstegy&apos;s Facebook and Instagram pages.
                      Following those external links is governed by those
                      platforms&apos; own privacy policies.
                    </li>
                    <li>
                      <strong>International transfers:</strong>{" "}
                      <span className="font-mono text-xs text-[#263eff]">
                        [CONFIRM WHETHER DATA IS PROCESSED OUTSIDE INDIA]
                      </span>{" "}
                      Because Upstegy advises clients in India and the GCC and
                      may use cloud hosting or email services located outside
                      India, cross-border data handling must be confirmed and
                      reviewed by counsel.
                    </li>
                  </ul>
                </section>

                <section
                  id="retention-and-security"
                  aria-labelledby="retention-and-security-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="retention-and-security-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {policySections[5].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {policySections[5].directAnswer}
                  </p>
                  <ul className="mt-3 list-disc space-y-2 pl-5">
                    <li>
                      <strong>Retention period:</strong>{" "}
                      <span className="font-mono text-xs text-[#263eff]">
                        [CONFIRM RETENTION PERIOD]
                      </span>{" "}
                      Specify how long inquiry emails, form submissions, and
                      hosting logs are kept and when they are deleted.
                    </li>
                    <li>
                      <strong>Security practices:</strong>{" "}
                      <span className="font-mono text-xs text-[#263eff]">
                        [CONFIRM VERIFIED SECURITY PRACTICES]
                      </span>{" "}
                      Describe only verified technical and organizational
                      safeguards (for example, HTTPS/TLS transport and access
                      controls once confirmed in production).
                    </li>
                  </ul>
                </section>

                <section
                  id="your-rights-and-choices"
                  aria-labelledby="your-rights-and-choices-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="your-rights-and-choices-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {policySections[6].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {policySections[6].directAnswer}
                  </p>
                  <p className="mt-3">
                    <span className="font-mono text-xs text-[#263eff]">
                      [LEGAL REVIEW REQUIRED]
                    </span>{" "}
                    Qualified counsel should confirm which laws apply to
                    Upstegy&apos;s visitors and clients—including India&apos;s
                    Digital Personal Data Protection Act, 2023 and the Digital
                    Personal Data Protection Rules, 2025 (including applicable
                    commencement dates), as well as any relevant GCC data
                    protection frameworks—and specify the exact rights, consent
                    mechanisms, and grievance-redressal process available to
                    individuals.
                  </p>
                </section>

                <section
                  id="policy-changes"
                  aria-labelledby="policy-changes-heading"
                  className="scroll-mt-28 border-t border-base-300 pt-8"
                >
                  <h2
                    id="policy-changes-heading"
                    className="text-xl font-medium tracking-tight text-[#05074d] md:text-2xl"
                  >
                    {policySections[7].question}
                  </h2>
                  <p className="mt-3 font-medium text-base-content">
                    {policySections[7].directAnswer}
                  </p>
                  <p className="mt-4">
                    If you have questions about an inquiry you submitted or want
                    to contact Upstegy while this policy is being finalized,
                    visit our{" "}
                    <Link
                      href="/contact"
                      className="text-[#263eff] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
                    >
                      Contact page
                    </Link>{" "}
                    or email{" "}
                    <a
                      href={`mailto:${contactEmail}`}
                      className="text-[#263eff] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
                    >
                      {contactEmail}
                    </a>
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
