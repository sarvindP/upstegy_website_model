import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  HiAcademicCap,
  HiLightBulb,
  HiMagnifyingGlassCircle,
  HiUserGroup,
} from "react-icons/hi2";
import { FaqSection } from "@/components/home/FaqSection";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { ApproachCardsReveal } from "@/components/motion/ApproachCardsReveal";
import { BrandStar } from "@/components/ui/BrandStar";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { createPageMetadata } from "@/lib/metadata";
import { pageFaqs } from "@/lib/page-faqs";
import { PageSchema } from "@/lib/page-schema";

const pageTitle = "About Upstegy | Business & Management Consulting";
const description =
  "Boutique management consulting firm in Calicut, Kerala, led by Dr. Siddique Sidheeqi and Abdul Basith, advising leadership teams in India and the GCC.";

const baseMetadata = createPageMetadata({
  title: "About Upstegy",
  description,
  path: "/about",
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

const aboutOverviewStats = [
  { value: "200 cr+", label: "Client Revenue" },
  { value: "+80%", label: "Year-over-Year Growth" },
  { value: "100+", label: "Strategic Engagements" },
  { value: "5+", label: "Years of Expertise" },
] as const;

const aboutClientLogos = [
  { name: "Al Maskari", src: "/images/clients/al_maskari.png" },
  { name: "Algebra Global School", src: "/images/clients/algebra.png" },
  { name: "Amber & Bloom", src: "/images/clients/Amber_%26_bloom.avif" },
  { name: "Berry Sofas", src: "/images/clients/berry_sofas.png" },
  { name: "Dihliz World School", src: "/images/clients/dihliz.png" },
  { name: "Edufy Publications", src: "/images/clients/edufy.png" },
  { name: "Fineporio Tile Store", src: "/images/clients/fineporio.png" },
  { name: "IAME", src: "/images/clients/iame.png" },
  { name: "Insocia", src: "/images/clients/Insocia.svg" },
  { name: "ISET", src: "/images/clients/iset.png" },
  { name: "Just Nuts", src: "/images/clients/just_nuts.svg" },
  { name: "Juza", src: "/images/clients/juza-logo.avif" },
  { name: "Learnfidence", src: "/images/clients/Learnfidence.webp" },
  { name: "Lychka", src: "/images/clients/lychka.png" },
  { name: "Meyfo", src: "/images/clients/meyfo.png" },
  { name: "Orchid Grill House", src: "/images/clients/orchid_grill_house.png" },
  { name: "Samsar", src: "/images/clients/samsar.png" },
  { name: "Texora", src: "/images/clients/texora.png" },
  { name: "TFC", src: "/images/clients/tfc_logo_cc.png" },
  { name: "Veg Urban", src: "/images/clients/veg_urban.png" },
  { name: "Amaala Global", src: "/images/clients/amaala-global.png" },
  { name: "Goodwill Shoes & Bags", src: "/images/clients/Goodwill%20Shoes%20%26%20Bags%20Logo.png" },
  { name: "Home Craves", src: "/images/clients/Home%20Craves%20Purple%20Sticker%20Logo.png" },
  { name: "KiddyFly", src: "/images/clients/Kiddyfly%20Playful%20Rainbow%20Logo.png" },
  { name: "Hal & Al's", src: "/images/clients/Made%20With%20Love_%20Hal%20%26%20Al%E2%80%99s%20Badge.png" },
  { name: "Mamber & Bloom", src: "/images/clients/Mamber%20%26%20Bloom%20Floral%20Emblem.png" },
  { name: "Almusafir", src: "/images/clients/Olive-Green%20Arabic%20Travel%20Logo.png" },
  { name: "Peixun School of Research & Training", src: "/images/clients/Peixun%20Research%20%26%20Training%20Logo.png" },
] as const;

const approachSteps = [
  {
    number: "01",
    title: "Understand & Assess",
    summary:
      "Review financial, operating, and customer facts and interview leaders before drafting recommendations.",
    Icon: HiMagnifyingGlassCircle,
  },
  {
    number: "02",
    title: "Shape The Output",
    summary:
      "Deliver the strategic plan, financial model, DPR, SOP structure, or dashboard the decision requires.",
    Icon: HiLightBulb,
  },
  {
    number: "03",
    title: "Guide & Coordinate",
    summary:
      "Advise alongside your team and coordinate with qualified audit, tax, legal, or valuation specialists.",
    Icon: HiUserGroup,
  },
  {
    number: "04",
    title: "Hand Over With Clarity",
    summary:
      "Assign named owners, measures, and review dates so routines hold after our involvement reduces.",
    Icon: HiAcademicCap,
  },
] as const;

const coFounders = [
  {
    imageSrc: "/images/IMG_5940.JPG",
    name: "Dr. Siddique Sidheeqi",
    role: "Co-Founder and Principal Consultant",
    linkedinHref: "https://www.linkedin.com",
    instagramHref: "https://www.instagram.com/upstegy/",
    bio: [
      [
        { text: "Leads Upstegy’s work on organisation, people systems, and management practice. He brings " },
        { text: "over two decades of experience in academia and consulting", highlight: true },
        { text: ", serving as " },
        { text: "Assistant Professor and Research Supervisor in Commerce and Management Studies", highlight: true },
        { text: ", with research published in international journals and listed in the " },
        { text: "AD Scientific Index", highlight: true },
        { text: "." },
      ],
      [
        { text: "At Upstegy, he advises companies and institutions on growth models, operating efficiency, and leadership structures, turning management research into decisions a team can act on." },
      ],
    ],
    focus: [
      "Organisation design & people systems",
      "Management diagnostics & research",
      "Leadership development",
      "Education sector strategy",
    ],
  },
  {
    imageSrc: "/images/IMG_5923.jpg",
    name: "Abdul Basith",
    role: "Co-Founder and Senior Consultant",
    linkedinHref: "https://www.linkedin.com",
    instagramHref: "https://www.instagram.com/upstegy/",
    bio: [
      [
        { text: "Leads Upstegy’s work on growth strategy, brand positioning, and market entry. An " },
        { text: "alumnus of IIM Kozhikode", highlight: true },
        { text: " and " },
        { text: "graduate in Communication Studies", highlight: true },
        { text: ", he has spent " },
        { text: "14 years co-founding and scaling ventures", highlight: true },
        { text: " across education, digital media, tourism, and advisory." },
      ],
      [
        { text: "Alongside Upstegy, he leads SNEWS Education Group (with offices in Jeddah and Dubai), serves as Director of Strategy at Almusafir Tourism and Programme Director of the ISTD Kozhikode Chapter Training Wing, and has spoken at " },
        { text: "international forums across 45+ countries", highlight: true },
        { text: "." },
      ],
    ],
    focus: [
      "Growth & market entry strategy",
      "Brand positioning",
      "Consumer & education businesses",
      "GCC markets",
    ],
  },
] as const;

export default function AboutPage() {
  return (
    <InteriorShell>
      <PageSchema
        path="/about"
        title={pageTitle}
        description={description}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About Upstegy", path: "/about" },
        ]}
        faq={[...pageFaqs.about]}
      />

      <main id="main" className="bg-white text-base-content">
        {/* 1. Editorial Hero (55/45 split above single wide image) */}
        <section
          aria-labelledby="about-hero-heading"
          className="bg-white py-16 text-base-content md:py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:items-start lg:gap-12">
              <h1
                id="about-hero-heading"
                className="text-[clamp(2rem,1.15rem+2vw,3.1rem)] leading-[1.08] font-medium tracking-[-0.035em] text-[#05074d]"
              >
                A consulting firm focused on the decisions behind{" "}
                <span className="font-serif-display italic">
                  business performance
                </span>
              </h1>

              <div className="flex flex-col items-start lg:items-end">
                <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                  <SharpCtaButton
                    href="/contact"
                    label="Book a strategy call"
                    variant="navy"
                  />
                  <Link
                    href="/services"
                    className="inline-flex min-h-[2.75rem] items-center justify-center rounded-[10px] border border-[#05074d]/25 px-5 py-2.5 text-sm font-normal text-[#05074d] transition-colors hover:border-[#05074d] hover:bg-[#f4f4f4]"
                  >
                    Explore services
                  </Link>
                </div>
                <p className="mt-3.5 max-w-md text-left text-sm leading-[1.6] text-base-content/75 md:text-[0.9375rem] lg:text-right">
                  Based in Calicut, Kerala, Upstegy advises founders and
                  leadership teams across India and the GCC on strategy,
                  finance, operations, and growth.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-3 lg:items-stretch">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#f4f4f4] md:aspect-[16/9] md:rounded-3xl lg:col-span-2 lg:aspect-auto lg:min-h-[24rem]">
                <Image
                  src="/images/IMG_5939.JPG"
                  alt="Upstegy co-founders and client leadership at a consulting workshop"
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-center"
                  priority
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                />
              </div>

              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#EA580C] p-7 text-white md:rounded-3xl md:p-8 lg:col-span-1">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-[#FDBA74]/35 via-[#FB923C]/15 to-transparent"
                />
                <div className="relative z-10 flex justify-end">
                  <BrandStar
                    size={48}
                    className="size-12 brightness-0 invert motion-safe:animate-[hero-eyebrow-star-rotate_12s_linear_infinite]"
                  />
                </div>
                <p className="relative z-10 mt-8 text-[clamp(1.125rem,1rem+0.4vw,1.35rem)] leading-[1.45] font-medium tracking-[-0.02em] text-white">
                  We work with founders, business owners and management teams
                  across India and the GCC on matters that influence business
                  direction, financial performance, organisation and growth.
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* 2. About Upstegy overview + track record + client logos */}
        <section
          id="about-overview"
          aria-label="About Upstegy overview"
          className="bg-[#f4f4f4] py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="min-w-0">
              <p className="text-[clamp(1.6rem,1.15rem+1.75vw,2.65rem)] leading-[1.26] font-normal tracking-[-0.03em] text-[#1a1a1a]">
                Upstegy helps business owners and leadership teams across India
                and the GCC make clearer decisions on strategy, finance and
                operations. Our advice is grounded in your business, your
                priorities and the stage you’re at.
              </p>

              <div
                className="mt-8 flex items-center -space-x-5"
                aria-label="Client leadership community"
              >
                {[
                  "/profile_persons/worldface-spanish-guy-white-background_53876-137665.avif",
                  "/profile_persons/portrait-white-man-isolated_53876-40306.avif",
                  "/profile_persons/casual-young-african-man-smiling-isolated-white_93675-128895.avif",
                  "/profile_persons/closeup-young-female-professional-making-eye-contact-against-colored-background_662251-651.avif",
                ].map((src, index) => (
                  <div
                    key={src}
                    className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-4 border-[#f4f4f4] bg-white"
                    style={{ width: 56, height: 56, zIndex: index + 1 }}
                  >
                    <Image
                      src={src}
                      alt={`Upstegy client leader ${index + 1}`}
                      width={56}
                      height={56}
                      loading="eager"
                      unoptimized
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>

              <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 md:inline-grid md:grid-flow-col md:auto-cols-max md:gap-0">
                {aboutOverviewStats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`flex flex-col gap-1.5 ${
                      index > 0
                        ? "md:border-l md:border-base-300 md:pl-8"
                        : ""
                    } ${index < aboutOverviewStats.length - 1 ? "md:pr-8" : ""}`}
                  >
                    <dd className="font-sans text-[clamp(1.75rem,1.35rem+1vw,2.25rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#1a1a1a]">
                      {stat.value}
                    </dd>
                    <dt className="text-xs font-normal text-base-content/60">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>

              <div className="mt-14 overflow-hidden" aria-hidden>
                <div className="about-client-logos__track">
                  {[0, 1].map((copy) => (
                    <div
                      key={copy}
                      className="flex shrink-0 items-center gap-12 pr-12"
                    >
                      {aboutClientLogos.map((logo) => (
                        <div
                          key={`${copy}-${logo.name}`}
                          className="flex h-14 w-32 shrink-0 items-center justify-center"
                        >
                          <Image
                            src={logo.src}
                            alt=""
                            width={128}
                            height={56}
                            unoptimized
                            className="max-h-12 w-auto max-w-full object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <p className="sr-only">
                Client logos including{" "}
                {aboutClientLogos.map((logo) => logo.name).join(", ")}.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Our co-founders (minimal editorial portrait-card concept) */}
        <section
          id="co-founders"
          aria-labelledby="co-founders-heading"
          className="scroll-mt-24 bg-white py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
              <div className="max-w-2xl">
                <SectionEyebrow>Co-founders</SectionEyebrow>
                <h2
                  id="co-founders-heading"
                  className="mt-4 text-[clamp(2rem,1.25rem+2.2vw,56px)] leading-[1.08] font-medium tracking-[-0.025em] text-[#05074d]"
                >
                  Our Co-Founders
                </h2>
                <p className="mt-3 text-base leading-[1.7] text-base-content/75">
                  Upstegy is led by its two co-founders, who work directly on
                  every engagement, combining academic management research,
                  consulting practice, and experience building businesses in
                  India and the Gulf.
                </p>
              </div>

              <SharpCtaButton
                href="/contact"
                label="Book a strategy call"
                variant="navy"
                className="shrink-0 self-start"
              />
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:gap-10">
              {coFounders.map((founder) => (
                <article key={founder.name} className="flex flex-col">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f4f4f4]">
                    <Image
                      src={founder.imageSrc}
                      alt={`${founder.name}, ${founder.role}`}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="mt-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-medium tracking-tight text-[#05074d]">
                          {founder.name}
                        </h3>
                        <p className="mt-0.5 font-sans text-xs text-base-content/65">
                          {founder.role}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5">
                        <a
                          href={founder.linkedinHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${founder.name} on LinkedIn`}
                          className="inline-flex size-8 items-center justify-center rounded-full transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
                        >
                          <Image
                            src="/icons/LinkedIn_icon_circle.svg.webp"
                            alt=""
                            width={28}
                            height={28}
                            className="size-7 object-contain"
                          />
                        </a>
                        <a
                          href={founder.instagramHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${founder.name} on Instagram`}
                          className="inline-flex size-8 items-center justify-center rounded-full transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
                        >
                          <Image
                            src="/icons/instagram.png"
                            alt=""
                            width={28}
                            height={28}
                            className="size-7 object-contain"
                          />
                        </a>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-base-content/75">
                      {founder.bio.map((paragraph, pIndex) => (
                        <p key={`${founder.name}-bio-${pIndex}`}>
                          {paragraph.map((segment, sIndex) =>
                            "highlight" in segment && segment.highlight ? (
                              <span
                                key={`${founder.name}-seg-${pIndex}-${sIndex}`}
                                className="font-medium text-[#05074d]"
                              >
                                {segment.text}
                              </span>
                            ) : (
                              <span
                                key={`${founder.name}-seg-${pIndex}-${sIndex}`}
                              >
                                {segment.text}
                              </span>
                            ),
                          )}
                        </p>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {founder.focus.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-[#f4f4f4] px-3 py-1 text-xs font-medium text-[#05074d]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Our approach (white background + bordered navy-icon cards) */}
        <section
          id="our-approach"
          aria-labelledby="our-approach-heading"
          className="scroll-mt-24 bg-white py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="grid items-end gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12">
              <div>
                <SectionEyebrow>Approach</SectionEyebrow>
                <h2
                  id="our-approach-heading"
                  className="mt-5 text-[clamp(2rem,1.25rem+2.2vw,56px)] leading-[1.08] font-medium tracking-[-0.025em] text-[#05074d]"
                >
                  Our Approach
                </h2>
              </div>
              <p className="text-sm leading-[1.45] text-base-content/70 lg:ml-auto lg:max-w-[44rem] lg:pb-2 lg:text-right">
                <span className="lg:block">
                  We start by understanding the business and the decision under review,
                </span>
                <span className="lg:block">
                  agreeing scope before any recommendation is drafted.
                </span>
              </p>
            </div>

            <ApproachCardsReveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {approachSteps.map((step, index) => {
                const Icon = step.Icon;
                const iconColorClass =
                  [
                    "text-[#263eff]",
                    "text-[#ea580c]",
                    "text-[#059669]",
                    "text-[#6d28d9]",
                  ][index] ?? "text-[#05074d]";

                return (
                  <li key={step.number} data-approach-card className="flex">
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

        <FaqSection
          items={pageFaqs.about}
          idPrefix="about-faq"
          sectionId="about-faq"
          headingId="about-faq-heading"
        />
      </main>
    </InteriorShell>
  );
}
