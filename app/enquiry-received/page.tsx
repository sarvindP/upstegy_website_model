import type { Metadata } from "next";
import Link from "next/link";
import { HiArrowUpRight, HiCheckCircle } from "react-icons/hi2";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = createPageMetadata({
  title: "Enquiry received",
  description:
    "Thank you. Your enquiry has been received by the Upstegy Consulting team.",
  path: "/enquiry-received",
  noIndex: true,
});

const nextSteps = [
  {
    number: "01",
    text: "A consultant reads your answers and the context you gave.",
  },
  {
    number: "02",
    text: "You receive a short personal note and a proposed time to speak.",
  },
  {
    number: "03",
    text: "On the call, we decide together whether Upstegy's work is relevant to the issue and what the next step would be.",
  },
] as const;

export default function EnquiryReceivedPage() {
  const phone = siteConfig.contact.phone;
  const phoneHref = phone.replace(/\s/g, "");

  return (
    <InteriorShell>
      <main id="main" className="bg-white text-base-content">
        <section
          aria-labelledby="enquiry-received-heading"
          className="bg-white py-16 md:py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="max-w-3xl">
              <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#ecfdf5] text-[#059669]">
                <HiCheckCircle className="size-6" aria-hidden />
              </div>

              <h1
                id="enquiry-received-heading"
                className="mt-6 text-[clamp(2.15rem,1.25rem+2.5vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.035em] text-[#05074d]"
              >
                Thank you. Your enquiry has been{" "}
                <span className="font-serif-display italic">received.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-[1.7] text-base-content/80 md:text-[1.0625rem]">
                A member of the Upstegy team will read your details and reply to
                you by your preferred contact method.
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-start">
              {/* What happens next */}
              <div className="rounded-3xl bg-[#f4f4f4] p-7 md:p-9">
                <h2 className="text-xl font-medium tracking-[-0.02em] text-[#05074d] md:text-2xl">
                  What happens next
                </h2>

                <ol className="mt-6 space-y-5">
                  {nextSteps.map((step) => (
                    <li
                      key={step.number}
                      className="flex items-start gap-4 border-t border-base-300/70 pt-5 first:border-t-0 first:pt-0"
                    >
                      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#05074d] text-xs font-semibold text-white">
                        {step.number}
                      </span>
                      <p className="pt-1 text-sm leading-[1.65] text-base-content/85 md:text-base">
                        {step.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* While you wait */}
              <aside className="rounded-3xl bg-[#05074d] p-7 text-white md:p-9">
                <h2 className="text-xl font-medium tracking-[-0.02em] text-white md:text-2xl">
                  While you wait
                </h2>
                <p className="mt-3 text-sm leading-[1.65] text-white/80">
                  Explore our recent client work and practical guidance on
                  strategy, finance, and management systems.
                </p>

                <div className="mt-6 space-y-3">
                  <Link
                    href="/insights"
                    className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#05074d]"
                  >
                    <span>Insights &amp; articles</span>
                    <HiArrowUpRight className="size-4" aria-hidden />
                  </Link>
                  <Link
                    href="/case-studies"
                    className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#05074d]"
                  >
                    <span>Case studies</span>
                    <HiArrowUpRight className="size-4" aria-hidden />
                  </Link>
                  <Link
                    href="/services"
                    className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#05074d]"
                  >
                    <span>Consulting services</span>
                    <HiArrowUpRight className="size-4" aria-hidden />
                  </Link>
                </div>

                <div className="mt-8 border-t border-white/15 pt-5 text-xs leading-[1.6] text-white/75">
                  <p>
                    If your matter is urgent, message or call us on WhatsApp at{" "}
                    <a
                      href={`tel:${phoneHref}`}
                      className="font-medium text-white underline underline-offset-4"
                    >
                      {phone}
                    </a>
                    .
                  </p>
                </div>

                <div className="mt-6">
                  <SharpCtaButton
                    href="/"
                    label="Return to home"
                    variant="surface"
                    className="w-full"
                  />
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
    </InteriorShell>
  );
}
