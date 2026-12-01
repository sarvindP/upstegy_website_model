import Image from "next/image";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";

export function ClosingCtaSection() {
  return (
    <section
      id="closing-cta"
      aria-labelledby="home-closing-cta-heading"
      className="bg-white pb-[100px]"
    >
      <div className="hero-fold-gutter mx-auto w-full" data-scroll-intro>
        <div className="relative flex min-h-[24rem] items-center overflow-hidden rounded-3xl bg-[#05074d] p-8 text-white md:min-h-[28rem] md:p-14">
          <Image
            src="/images/coroporate_strategy.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 90vw, 100vw"
            className="object-cover object-center"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0a0c10]/95 via-[#0a0c10]/78 to-[#0a0c10]/20"
            aria-hidden
          />
          <div className="relative z-10 max-w-xl">
            <h2
              id="home-closing-cta-heading"
              className="text-[clamp(2rem,1.25rem+2.2vw,52px)] leading-[1.08] font-medium tracking-[-0.03em] text-white"
            >
              Bring us the business decision on your desk.
            </h2>
            <p className="mt-5 text-sm leading-[1.7] text-white/80 md:text-base">
              Book an initial strategy call to discuss your priorities, margins,
              or operating systems with our consulting team across India and the
              GCC.
            </p>
            <div className="mt-8">
              <SharpCtaButton
                href="/book-a-strategy-call"
                label="Book a strategy call"
                variant="surface"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
