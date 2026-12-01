import type { Metadata } from "next";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import {
  HiEnvelope,
  HiGlobeAlt,
  HiMapPin,
  HiPhone,
} from "react-icons/hi2";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqSection } from "@/components/home/FaqSection";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { createPageMetadata } from "@/lib/metadata";
import { pageFaqs } from "@/lib/page-faqs";
import { PageSchema } from "@/lib/page-schema";
import { siteConfig } from "@/lib/site-config";

const pageTitle = "Contact Upstegy | Business Consulting in India and GCC";
const description =
  "Contact Upstegy, based in Calicut, Kerala, to discuss consulting requirements for your business in India or the GCC.";

const baseMetadata = createPageMetadata({
  title: "Contact Upstegy",
  description,
  path: "/contact",
});

export const metadata: Metadata = {
  ...baseMetadata,
  title: pageTitle,
  openGraph: {
    ...baseMetadata.openGraph,
    title: pageTitle,
  },
  twitter: {
    ...baseMetadata.twitter,
    title: pageTitle,
  },
};

export default function ContactPage() {
  const email = siteConfig.contact.email;
  const phone = siteConfig.contact.phone;
  const phoneHref = phone.replace(/\s/g, "");

  return (
    <InteriorShell>
      <PageSchema
        path="/contact"
        title={pageTitle}
        description={description}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
        faq={[...pageFaqs.contact]}
      />

      <main id="main" className="bg-white text-base-content">
        <section
          aria-labelledby="contact-hero-heading"
          className="bg-white py-16 md:py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start lg:gap-16">
              {/* Left Column: H1, Intro & 2x2 Contact Details */}
              <div className="flex flex-col justify-between">
                <div>
                  <h1
                    id="contact-hero-heading"
                    className="text-[clamp(2.25rem,1.4rem+2.8vw,3.75rem)] leading-[1.06] font-medium tracking-[-0.035em] text-[#05074d]"
                  >
                    Talk to Upstegy about your{" "}
                    <span className="font-serif-display italic">
                      business requirement
                    </span>
                  </h1>

                  <p className="mt-6 max-w-xl text-base leading-[1.7] text-base-content/75 md:text-[1.0625rem]">
                    If you run a business in India or the GCC and have a plan,
                    an expansion, a management issue or a significant commercial
                    decision to discuss, write to us. Share a short outline of
                    the requirement and we will identify the right next step.
                  </p>
                </div>

                {/* 2x2 Contact Details Grid (matching reference layout) */}
                <dl className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                  <div>
                    <dt className="inline-flex items-center gap-2 text-sm font-semibold text-[#05074d]">
                      <HiPhone className="size-4 text-[#263eff]" aria-hidden />
                      <span>Phone &amp; WhatsApp</span>
                    </dt>
                    <dd className="mt-2 space-y-1 text-sm leading-[1.6] text-base-content/75">
                      <p>
                        <a
                          href={`tel:${phoneHref}`}
                          className="transition-colors hover:text-[#263eff]"
                        >
                          {phone}
                        </a>
                      </p>
                      <p className="text-xs text-base-content/60">
                        Available for calls and WhatsApp messages
                      </p>
                    </dd>
                  </div>

                  <div>
                    <dt className="inline-flex items-center gap-2 text-sm font-semibold text-[#05074d]">
                      <HiMapPin className="size-4 text-[#263eff]" aria-hidden />
                      <span>Our Location</span>
                    </dt>
                    <dd className="mt-2 text-sm leading-[1.6] text-base-content/75">
                      <p className="font-medium text-[#05074d]">
                        Upstegy Consulting
                      </p>
                      <p>
                        2nd Floor, Emerald Mall, Mavoor Road, Calicut
                        (Kozhikode), Kerala 673004, India
                      </p>
                    </dd>
                  </div>

                  <div>
                    <dt className="inline-flex items-center gap-2 text-sm font-semibold text-[#05074d]">
                      <HiEnvelope className="size-4 text-[#263eff]" aria-hidden />
                      <span>Email</span>
                    </dt>
                    <dd className="mt-2 text-sm leading-[1.6] text-base-content/75">
                      <a
                        href={`mailto:${email}`}
                        className="transition-colors hover:text-[#263eff] hover:underline"
                      >
                        {email}
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="inline-flex items-center gap-2 text-sm font-semibold text-[#05074d]">
                      <HiGlobeAlt className="size-4 text-[#263eff]" aria-hidden />
                      <span>Social Network</span>
                    </dt>
                    <dd className="mt-2.5 flex items-center gap-3">
                      {siteConfig.social.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Upstegy on ${item.label}`}
                          className="inline-flex size-8 items-center justify-center rounded-full bg-[#eef2ff] text-[#263eff] transition-colors hover:bg-[#263eff] hover:text-white"
                        >
                          {item.icon === "facebook" ? (
                            <FaFacebookF className="size-3.5" aria-hidden />
                          ) : item.icon === "instagram" ? (
                            <FaInstagram className="size-3.5" aria-hidden />
                          ) : (
                            <FaLinkedinIn className="size-3.5" aria-hidden />
                          )}
                        </a>
                      ))}
                    </dd>
                  </div>
                </dl>

                <div className="mt-10 border-t border-base-200 pt-6 text-xs leading-[1.65] text-base-content/65">
                  <p className="font-medium text-[#05074d]">
                    Serving businesses in India and the GCC
                  </p>
                  <p className="mt-1">
                    We work with businesses in Kerala, other Indian states and
                    the GCC, in person and through scheduled online working
                    sessions. Registered entity: Upstegy Consulting LLP.
                  </p>
                </div>
              </div>

              {/* Right Column: Rounded Navy Enquiry Form Card */}
              <div className="rounded-3xl bg-[#05074d] p-7 text-white md:p-10">
                <h2 className="text-[clamp(1.5rem,1.2rem+0.8vw,2rem)] leading-[1.15] font-medium tracking-[-0.025em] text-white">
                  Book a strategy call
                </h2>
                <p className="mt-2.5 text-sm leading-[1.6] text-white/80">
                  For a quicker route, send an enquiry below or message us on
                  WhatsApp.
                </p>

                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        <FaqSection
          items={pageFaqs.contact}
          idPrefix="contact-faq"
          sectionId="contact-faq"
          headingId="contact-faq-heading"
        />
      </main>
    </InteriorShell>
  );
}
