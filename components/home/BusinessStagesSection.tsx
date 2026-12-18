import Link from "next/link";
import {
  HiOutlineArrowsRightLeft,
  HiOutlineArrowTrendingUp,
  HiOutlineRocketLaunch,
  HiOutlineUserGroup,
} from "react-icons/hi2";

const STAGE_CARDS = [
  {
    id: "starting",
    title: "Starting a\nNew Venture",
    summary:
      "Validate your idea with feasibility studies, financial models, and a clear launch roadmap.",
    href: "/services" as const,
    Icon: HiOutlineRocketLaunch,
  },
  {
    id: "growing",
    title: "Growing &\nEstablished",
    summary:
      "Strengthen margins, operating systems, and team priorities to scale with steady confidence.",
    href: "/services" as const,
    Icon: HiOutlineArrowTrendingUp,
  },
  {
    id: "family",
    title: "Family-Owned\nBusinesses",
    summary:
      "Bring clarity to governance, defined roles, and succession planning across generations.",
    href: "/services" as const,
    Icon: HiOutlineUserGroup,
  },
  {
    id: "transactions",
    title: "Strategic\nTransitions",
    summary:
      "Navigate acquisitions, restructuring, and major investments with focused preparation.",
    href: "/services" as const,
    Icon: HiOutlineArrowsRightLeft,
  },
];

export function BusinessStagesSection() {
  return (
    <section
      id="stages"
      className="bg-white py-14 md:py-20"
      aria-labelledby="business-stages-heading"
    >
      <div className="hero-fold-gutter mx-auto w-full">
        <div className="stages-atmosphere rounded-3xl px-6 py-12 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
          <div aria-hidden className="stages-atmosphere__arc stages-atmosphere__arc--secondary" />
          <div aria-hidden className="stages-atmosphere__arc stages-atmosphere__arc--primary" />
          <div aria-hidden className="stages-atmosphere__vignette" />
          <div className="relative z-10">
            {/* Header Row */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div data-scroll-intro>
              <h2
                id="business-stages-heading"
                className="font-[family-name:var(--font-heading)] text-[clamp(2rem,1.35rem+1.8vw,50px)] leading-[1.08] font-medium tracking-[-0.03em] text-white"
              >
                Advice for the stage{" "}
                <span className="font-serif-display italic">
                  your business is in
                </span>
              </h2>
            </div>
          </div>

          {/* 4-Column Minimal Card Grid */}
          <ul
            data-scroll-stagger
            className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {STAGE_CARDS.map((stage) => {
              const isFeatured = stage.id === "growing";
              const Icon = stage.Icon;

              return (
                <li key={stage.id} data-scroll-item className="flex">
                  <Link
                    href={stage.href}
                    className={`group flex min-h-[280px] w-full flex-col justify-between rounded-2xl p-7 transition-colors duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:p-8 ${
                      isFeatured
                        ? "bg-[#fff] text-[#05074d] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.45)]"
                        : "bg-white/[0.08] text-white hover:bg-white/[0.14]"
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-300 ${
                          isFeatured
                            ? "bg-[#05074d]/8 text-[#05074d]"
                            : "bg-white/10 text-white"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>

                      <h3
                        className={`mt-6 whitespace-pre-line font-[family-name:var(--font-heading)] text-[1.375rem] leading-[1.2] font-medium tracking-[-0.02em] ${
                          isFeatured ? "text-[#05074d]" : "text-white"
                        }`}
                      >
                        {stage.title}
                      </h3>
                    </div>

                    <p
                      className={`mt-5 text-sm leading-[1.6] ${
                        isFeatured ? "text-[#4b5563]" : "text-white/75"
                      }`}
                    >
                      {stage.summary}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
