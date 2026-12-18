import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import {
  HiChevronDown,
  HiEnvelope,
  HiMapPin,
  HiPhone,
} from "react-icons/hi2";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroScrollFade } from "@/components/motion/HeroScrollFade";
import { PriveScrollReveals } from "@/components/motion/PriveScrollReveals";
import { PriveHeroEntrance } from "@/components/motion/PriveHeroEntrance";
import { MeshDriftShader } from "@/components/ui/mesh-drift-shader";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { createPageMetadata } from "@/lib/metadata";
import { PageSchema } from "@/lib/page-schema";

const pageTitle = "Upstegy Privé | Private Business Community for Founders & CEOs";
const description =
  "By invitation, by approval, by standard. Upstegy Privé is a premium, private business community of founders, CEOs, and senior business owners across Kerala and the GCC.";

const baseMetadata = createPageMetadata({
  title: "Upstegy Privé",
  description,
  path: "/prive",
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

const memberBenefits = [
  {
    number: "01",
    title: "Peer mastermind groups, actively managed",
    detail:
      "Structured peer circles moderated to keep discussions candid, confidential, and commercially relevant.",
  },
  {
    number: "02",
    title: "Vision setting & annual growth planning for your business",
    detail:
      "Annual strategic alignment to set clear commercial priorities, capital focus, and growth targets.",
  },
  {
    number: "03",
    title: "Shariah-compliant business and Zakat advisory",
    detail:
      "Specialist guidance on Shariah-compliant business practices and structured Zakat advisory where context requires.",
  },
  {
    number: "04",
    title: "Two flagship, invite only in-person events & meetups",
    detail:
      "Closed-door executive gatherings bringing together founders and senior owners across Kerala and the GCC.",
  },
  {
    number: "05",
    title: "Business presentations by members & referral network",
    detail:
      "Member-led business spotlights and trusted peer referrals built on shared standards.",
  },
  {
    number: "06",
    title: "Two private consulting sessions per year",
    detail:
      "Dedicated one-on-one advisory sessions handled directly by Upstegy’s principals.",
  },
  {
    number: "07",
    title: "Systems and operations framework for your business",
    detail:
      "Practical operating frameworks designed for implementation rather than presentation.",
  },
  {
    number: "08",
    title: "Full year of masterclasses across five core business areas",
    detail:
      "Year-round executive sessions covering strategy, finance, operations, brand positioning, and growth.",
  },
  {
    number: "09",
    title: "Discounted tickets to all Upstegy programmes",
    detail:
      "Preferential member access across Upstegy’s workshops, forums, and executive programmes.",
  },
  {
    number: "10",
    title: "Private member portal groups and channels",
    detail:
      "Direct, private digital channels for ongoing peer exchange and member updates.",
  },
] as const;

const mentors = [
  {
    name: "Dr. Siddique Sidheeqi",
    role: "Asst. Professor Principal Consultant",
    imageSrc: "/images/IMG_5940.JPG",
    linkedinHref: "https://www.linkedin.com",
    instagramHref: "https://www.instagram.com/upstegy/",
    bio: "An Assistant Professor and Research Guide in Business and Management Studies, corporate trainer, and finance specialist with over two decades of academic and consulting experience. An AD Global Scientist published in leading international journals, Dr. Sidheeqi brings rare depth across financial advisory, management research, and corporate training to every engagement within Upstegy Privé.",
  },
  {
    name: "Abdul Basith",
    role: "Co-Founder & Principal Consultant - Upstegy",
    imageSrc: "/images/IMG_5923.jpg",
    linkedinHref: "https://www.linkedin.com",
    instagramHref: "https://www.instagram.com/upstegy/",
    bio: "An IIM Kozhikode alumnus and entrepreneur with experience across 45 countries, attending and speaking at global events on business strategy, education, and innovation. A columnist on business, geopolitics, and investment, he advises businesses on growth strategy, brand positioning, and scalable operations, bringing a perspective that is commercially sharp and globally informed.",
  },
] as const;

export default function PrivePage() {
  return (
    <>
      <PageSchema
        path="/prive"
        title={pageTitle}
        description={description}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Upstegy Privé", path: "/prive" },
        ]}
      />

      <div
        data-theme="prive-dark"
        className="relative min-h-screen bg-white text-[#140a00]"
      >
        <PriveHeroEntrance>
          <div className="bg-white">
            <HeroScrollFade scrollDistance={600} morphToContained>
              <section
                data-hero-fade-container
                className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden bg-[var(--bg-surface)] text-[var(--text-primary)] will-change-[transform,opacity,border-radius]"
                aria-label="Upstegy Privé"
              >
                <SiteHeader
                  variant="overlay"
                  compact
                  heroGutter
                  showUtilityBar={false}
                  minimalNav
                  disableScrollBehavior
                  contained
                />
                <div className="absolute inset-0 z-0 overflow-hidden" data-hero-bg-media>
                  <div className="absolute inset-0 will-change-transform" data-hero-bg-inner>
                    <MeshDriftShader />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.09] mix-blend-screen"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
                      backgroundRepeat: "repeat",
                      backgroundSize: "180px 180px",
                    }}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#0c0600]/80 via-[#140a00]/30 to-[#0c0600]/45"
                />

                <div
                  data-hero-fade-content
                  className="hero-fold-gutter relative z-[2] mx-auto flex w-full flex-1 flex-col items-center justify-center py-24 will-change-[opacity]"
                >
                  <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                    <div
                      data-hero-fade-copy
                      className="flex flex-col items-center will-change-transform"
                    >
                      <h1 className="font-sans text-[clamp(2.5rem,1.6rem+3.2vw,4.5rem)] leading-[1.04] font-normal tracking-[-0.03em] text-[var(--text-primary)]">
                        <span className="hero-headline-line block">Where Principals Meet.</span>
                        <span className="hero-headline-line block bg-gradient-to-t from-[#ffd966] via-[#fff1b8] to-[#fffdf7] bg-clip-text text-transparent">
                          And Growth Becomes Standard.
                        </span>
                      </h1>
                      <p
                        data-hero-supporting
                        className="mt-5 max-w-xl text-sm leading-[1.6] font-normal text-[var(--text-champagne)]/90 sm:text-[0.9375rem]"
                      >
                        A premium, private business community of founders, CEOs, and
                        senior business owners across Kerala and the GCC.
                      </p>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href="#member-benefits"
                        data-hero-cta
                        className="inline-flex min-h-[2.85rem] items-center justify-center rounded-full bg-[#0c0600] px-6 py-2.5 text-sm font-normal text-[#fffdf7] transition-colors hover:bg-[#1d1105]"
                      >
                        Member Benefits
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  data-hero-fade-content
                  className="relative z-[2] flex justify-center pb-8 will-change-[opacity]"
                >
                  <a
                    href="#about-prive"
                    data-hero-scroll-cue
                    aria-label="Scroll to About Upstegy Privé"
                    className="group inline-flex flex-col items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[var(--text-champagne)]/75 uppercase transition-colors hover:text-[var(--text-primary)]"
                  >
                    <span>Scroll</span>
                    <HiChevronDown
                      className="size-4 transition-transform duration-300 motion-safe:animate-bounce"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </section>
            </HeroScrollFade>
          </div>
        </PriveHeroEntrance>

        <main id="main" className="bg-white text-[#140a00]">
          <PriveScrollReveals>
          {/* About Upstegy & The Privé Standard */}
          <section
            id="about-prive"
            aria-labelledby="about-prive-heading"
            className="bg-white py-[96px] text-[#140a00]"
          >
            <div className="hero-fold-gutter mx-auto w-full">
              <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
                <div data-scroll-intro>
                  <SectionEyebrow className="!border-0 !bg-transparent !text-[#140a00]">
                    About Upstegy
                  </SectionEyebrow>
                  <h2
                    id="about-prive-heading"
                    className="mt-4 text-[clamp(2rem,1.25rem+2vw,3.1rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#140a00]"
                  >
                    Built for implementation, not presentation.
                  </h2>
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-medium tracking-[0.08em] text-[#6f5500] uppercase">
                        Membership Model
                      </p>
                      <p className="mt-1.5 text-sm font-medium text-[#140a00]">
                        One Tier. One Standard.
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-[0.08em] text-[#6f5500] uppercase">
                        Admission
                      </p>
                      <p className="mt-1.5 text-sm font-medium text-[#140a00]">
                        By Approval Only
                      </p>
                    </div>
                  </div>
                </div>

                <div data-scroll-intro className="space-y-5 text-base leading-[1.75] text-[#4a3f32]">
                  <p>
                    Upstegy Consulting LLP is a boutique business advisory firm
                    serving founders, CEOs, and senior leadership teams across
                    India and the GCC. We work across strategy, financial
                    advisory, operations, brand positioning, business enablement,
                    and change management. Where the context requires it, we also
                    bring specialist expertise in Shariah-compliant business
                    practices and Zakat advisory.
                  </p>
                  <p className="font-medium text-[#140a00]">
                    We are a senior team. Every engagement is handled directly by
                    our principals. Our work is built for implementation, not
                    presentation.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Member Benefits */}
          <section
            id="member-benefits"
            aria-labelledby="member-benefits-heading"
            className="scroll-mt-24 bg-white py-[96px] text-[#140a00]"
          >
            <div className="hero-fold-gutter mx-auto w-full">
              <div data-scroll-intro className="mx-auto flex max-w-2xl flex-col items-center text-center">
                <SectionEyebrow className="!border-0 !bg-transparent !text-[#140a00]">
                  Member Benefits
                </SectionEyebrow>
                <h2
                  id="member-benefits-heading"
                  className="mt-4 text-[clamp(2rem,1.25rem+2vw,3.1rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#140a00]"
                >
                  Ten pillars of the Privé membership
                </h2>
              </div>

              <div data-scroll-stagger className="mt-12 grid gap-5 md:grid-cols-2">
                {memberBenefits.map((benefit) => (
                  <article
                    key={benefit.number}
                    data-scroll-item
                    className="flex items-start gap-5 rounded-2xl bg-[#f4f4f4] p-6 sm:p-7"
                  >
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_25%_20%,#b38600_0%,#5c4200_42%,#140a00_85%,#0c0600_100%)] text-[11px] font-semibold tracking-[0.06em] text-[#fffdf7]">
                      {benefit.number}
                    </span>
                    <div>
                      <h3 className="text-lg leading-[1.3] font-medium tracking-[-0.02em] text-[#140a00]">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-sm leading-[1.6] text-[#4a3f32]">
                        {benefit.detail}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Mentorship */}
          <section
            id="mentorship"
            aria-labelledby="mentorship-heading"
            className="bg-[#f4f4f4] py-[96px] text-[#140a00]"
          >
            <div className="hero-fold-gutter mx-auto w-full">
              <div data-scroll-intro className="mx-auto flex max-w-2xl flex-col items-center text-center">
                <SectionEyebrow className="!border-0 !bg-transparent !text-[#140a00]">
                  Mentorship
                </SectionEyebrow>
                <h2
                  id="mentorship-heading"
                  className="mt-4 text-[clamp(2rem,1.25rem+2vw,3.1rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#140a00]"
                >
                  Led directly by Upstegy’s principals
                </h2>
              </div>

              <div data-scroll-stagger className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-10">
                {mentors.map((mentor) => (
                  <article
                    key={mentor.name}
                    data-scroll-item
                    className="flex flex-col overflow-hidden rounded-3xl bg-white"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f4f4f4]">
                      <Image
                        src={mentor.imageSrc}
                        alt={`${mentor.name}, ${mentor.role}`}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-7 sm:p-8">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-xl font-medium tracking-tight text-[#140a00]">
                            {mentor.name}
                          </h3>
                          <p className="mt-1 text-xs font-medium tracking-[0.06em] text-[#6f5500] uppercase">
                            {mentor.role}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5">
                          <a
                            href={mentor.linkedinHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${mentor.name} on LinkedIn`}
                            className="inline-flex size-8 items-center justify-center rounded-full transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6f5500]"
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
                            href={mentor.instagramHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${mentor.name} on Instagram`}
                            className="inline-flex size-8 items-center justify-center rounded-full transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6f5500]"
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
                      <p className="mt-4 text-sm leading-[1.7] text-[#4a3f32]">
                        {mentor.bio}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Privé Footer */}
          <footer
            id="membership-enquiry"
            aria-label="Upstegy Privé Footer"
            className="relative w-full overflow-hidden bg-[#140a00] py-[72px] text-[#fffdf7] lg:py-[88px]"
          >
              <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
                <MeshDriftShader />
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.09] mix-blend-screen"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
                    backgroundRepeat: "repeat",
                    backgroundSize: "180px 180px",
                  }}
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#0c0600]/85 via-[#140a00]/45 to-[#0c0600]/65"
              />

              <div className="hero-fold-gutter relative z-[2] mx-auto w-full">
                <div data-scroll-intro className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))] lg:gap-14">
                  <div>
                    <a
                      href="#"
                      className="inline-flex items-baseline gap-2 text-sm font-medium tracking-[0.22em] text-[#fffdf7] uppercase"
                    >
                      <span>Upstegy</span>
                      <span className="bg-gradient-to-r from-[#ffd966] via-[#fff1b8] to-[#ffc300] bg-clip-text font-semibold text-transparent">
                        Privé
                      </span>
                    </a>
                    <p className="mt-4 max-w-sm text-sm leading-[1.65] text-[#fff1b8]/80">
                      A premium, private business community of founders, CEOs, and
                      senior business owners across Kerala and the GCC.
                    </p>
                  </div>

                  <nav aria-label="Upstegy Privé sections">
                    <h3 className="text-xs font-medium tracking-[0.14em] text-[#ffd966] uppercase">
                      Privé
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm text-[#fff1b8]/85">
                      <li>
                        <a
                          href="#about-prive"
                          className="transition-colors hover:text-[#fffdf7]"
                        >
                          About Upstegy
                        </a>
                      </li>
                      <li>
                        <a
                          href="#member-benefits"
                          className="transition-colors hover:text-[#fffdf7]"
                        >
                          Member Benefits
                        </a>
                      </li>
                      <li>
                        <a
                          href="#mentorship"
                          className="transition-colors hover:text-[#fffdf7]"
                        >
                          Mentorship
                        </a>
                      </li>
                    </ul>
                  </nav>

                  <div>
                    <h3 className="text-xs font-medium tracking-[0.14em] text-[#ffd966] uppercase">
                      Privé Desk
                    </h3>
                    <ul className="mt-4 space-y-3.5 text-sm text-[#fff1b8]/85">
                      <li className="flex items-start gap-2.5">
                        <HiEnvelope
                          className="mt-0.5 size-4 shrink-0 text-[#ffd966]"
                          aria-hidden="true"
                        />
                        <a
                          href="mailto:prive@upstegy.com"
                          className="text-[#fffdf7] transition-colors hover:text-[#ffd966]"
                        >
                          prive@upstegy.com
                        </a>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <HiPhone
                          className="mt-0.5 size-4 shrink-0 text-[#ffd966]"
                          aria-hidden="true"
                        />
                        <a
                          href="tel:+919895510055"
                          className="text-[#fffdf7] transition-colors hover:text-[#ffd966]"
                        >
                          +91 98955 10055
                        </a>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <HiMapPin
                          className="mt-0.5 size-4 shrink-0 text-[#ffd966]"
                          aria-hidden="true"
                        />
                        <span>S20, 2nd Floor, Emerald Mall, Calicut</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-12 flex flex-col items-start justify-between gap-4 text-xs text-[#fff1b8]/65 sm:flex-row sm:items-center">
                  <p>© 2026 Upstegy Privé · Upstegy Consulting LLP</p>
                  <a
                    href="#"
                    className="transition-colors hover:text-[#fffdf7]"
                  >
                    Back to top
                  </a>
                </div>
              </div>
          </footer>
          </PriveScrollReveals>
        </main>

        <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3">
          <a
            href="https://wa.me/919895510055"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-transform hover:scale-105"
          >
            <FaWhatsapp className="size-7" aria-hidden="true" />
          </a>

          <Link
            href="/"
            aria-label="Back to Upstegy"
            className="inline-flex h-14 items-center gap-3.5 rounded-full bg-[var(--bg-canvas)]/95 px-5 text-[var(--text-primary)] shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md transition-colors hover:bg-[var(--bg-surface)]"
          >
            <Image
              src="/logos/logo_white.svg"
              alt="Upstegy"
              width={96}
              height={24}
              unoptimized
              className="h-5 w-auto"
            />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4 shrink-0 text-[var(--text-primary)]"
              aria-hidden="true"
            >
              <path d="M9 14L4 9l5-5" />
              <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11" />
            </svg>
          </Link>
        </div>
      </div>
    </>
  );
}
