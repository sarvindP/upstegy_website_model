import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { homeServiceGroups } from "@/lib/home-sections";

export function HomeServicesOverviewSection() {
  return (
    <section
      id="services-overview"
      aria-labelledby="home-services-heading"
      className="bg-[#f4f4f4] py-14 md:py-20 text-base-content"
    >
      <div className="hero-fold-gutter mx-auto w-full">
        <div
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          data-scroll-intro
        >
          <div className="max-w-3xl">
            <SectionEyebrow
              tone="blue"
              style={{ backgroundColor: "#e4e4e4" }}
            >
              Services
            </SectionEyebrow>
            <h2
              id="home-services-heading"
              className="mt-5 text-[clamp(2rem,1.25rem+2.2vw,56px)] leading-[1.06] font-medium tracking-[-0.03em] text-[#05074d]"
            >
              What can Upstegy{" "}
              <span className="font-serif-display italic">help you with?</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-[1.65] text-base-content/80">
              Upstegy advises founders, family-owned groups, and leadership
              teams across India and the GCC on corporate strategy, financial
              control, operating systems, organisation design, sales, and
              transactions, solving stalled growth, margin pressure, and
              founder-dependent execution.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-4">
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#05074d] underline decoration-[#05074d]/35 underline-offset-4 transition-colors hover:text-[#263eff] hover:decoration-[#263eff]"
            >
              <span>Explore industries</span>
              <HiArrowUpRight className="size-4" aria-hidden />
            </Link>
            <SharpCtaButton
              href="/services"
              label="View all services"
              variant="navy"
            />
          </div>
        </div>

        <ul
          data-scroll-stagger
          className="mt-12 grid gap-5 md:grid-cols-2"
        >
          {homeServiceGroups.map((group, index) => (
            <li
              key={group.id}
              data-scroll-item
              className="flex flex-col justify-between rounded-2xl bg-white p-7 md:p-8"
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#263eff] uppercase">
                  0{index + 1}
                </p>
                <h3 className="mt-3 text-[1.35rem] leading-[1.2] font-medium tracking-[-0.02em] text-[#05074d]">
                  {group.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-base-content/75 md:text-[0.9375rem]">
                  {group.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-base-300/70 pt-5">
                {group.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#05074d] transition-colors hover:text-[#263eff]"
                  >
                    <span>{link.label}</span>
                    <HiArrowUpRight className="size-3.5" aria-hidden />
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
