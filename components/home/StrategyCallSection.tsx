import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { strategyCallSteps } from "@/lib/home-sections";

export function StrategyCallSection() {
  return (
    <section
      id="strategy-call"
      aria-labelledby="strategy-call-heading"
      className="bg-[#f4f4f4] py-14 md:py-20 text-base-content"
    >
      <div className="hero-fold-gutter mx-auto w-full">
        <div
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          data-scroll-intro
        >
          <div className="max-w-3xl">
            <SectionEyebrow
              tone="orange"
              style={{ backgroundColor: "#e4e4e4" }}
            >
              Strategy call
            </SectionEyebrow>
            <h2
              id="strategy-call-heading"
              className="mt-5 text-[clamp(2rem,1.25rem+2.2vw,56px)] leading-[1.06] font-medium tracking-[-0.03em] text-[#05074d]"
            >
              What happens on a{" "}
              <span className="font-serif-display italic">strategy call?</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-[1.65] text-base-content/80">
              A 30-minute strategy call is a focused working conversation with
              an Upstegy advisor to diagnose the core decision on your desk,
              assess commercial and operational constraints, and agree on
              practical next steps, with no obligation.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-5">
            <Link
              href="/about#our-approach"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#05074d] underline decoration-[#05074d]/35 underline-offset-4 transition-colors hover:text-[#263eff] hover:decoration-[#263eff]"
            >
              <span>See our 4-stage engagement process</span>
              <HiArrowUpRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/#faq"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-base-content/75 transition-colors hover:text-[#05074d]"
            >
              <span>Common questions</span>
              <HiArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>

        <ol
          data-scroll-stagger
          className="mt-12 grid gap-5 lg:grid-cols-3"
        >
          {strategyCallSteps.map((item) => (
            <li
              key={item.step}
              data-scroll-item
              className="flex flex-col rounded-2xl bg-white p-7 md:p-8"
            >
              <span className="inline-flex w-fit rounded-full border border-[#05074d]/15 bg-[#f4f4f4] px-3 py-1 text-xs font-semibold tracking-[0.14em] text-[#05074d] uppercase">
                Step {item.step}
              </span>
              <h3 className="mt-5 text-[1.35rem] leading-[1.2] font-medium tracking-[-0.02em] text-[#05074d]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.65] text-base-content/75 md:text-[0.9375rem]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
