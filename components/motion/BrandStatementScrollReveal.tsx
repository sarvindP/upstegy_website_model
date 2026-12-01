"use client";

import { useGSAP } from "@gsap/react";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, registerGsapPlugins, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/prefers-reduced-motion";

type BrandStatementScrollRevealProps = {
  children: ReactNode;
};

export function BrandStatementScrollReveal({
  children,
}: BrandStatementScrollRevealProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  // Desktop (>= 768px): scrubbed text gradient sweep + pill scale reveal
  useGSAP(
    () => {
      registerGsapPlugins();

      const scope = scopeRef.current;
      if (!scope || prefersReducedMotion()) return;

      const heading =
        scope.querySelector<HTMLElement>("#brand-statement-heading") ?? scope;
      const lines = scope.querySelectorAll<HTMLElement>(
        "[data-brand-statement-line]",
      );
      const pills = scope.querySelectorAll<HTMLElement>(
        "[data-brand-statement-pill]",
      );
      const pillImages = scope.querySelectorAll<HTMLElement>(
        "[data-brand-statement-pill] img",
      );

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        if (lines.length) {
          gsap.set(lines, { backgroundPositionX: "100%" });

          gsap.to(lines, {
            backgroundPositionX: "0%",
            ease: "none",
            stagger: 0.4,
            scrollTrigger: {
              trigger: heading,
              start: "top 86%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          });
        }

        if (pills.length) {
          gsap.from(pills, {
            scale: 0,
            opacity: 0,
            transformOrigin: "center center",
            ease: "power2.out",
            stagger: 0.35,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: heading,
              start: "top 86%",
              end: "bottom 62%",
              scrub: 0.6,
            },
          });

          if (pillImages.length) {
            gsap.from(pillImages, {
              scale: 1.35,
              transformOrigin: "center center",
              ease: "power2.out",
              stagger: 0.35,
              clearProps: "transform",
              scrollTrigger: {
                trigger: heading,
                start: "top 86%",
                end: "bottom 62%",
                scrub: 0.6,
              },
            });
          }
        }
      });

      if (typeof document !== "undefined" && document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  // Mobile (< 768px): IntersectionObserver + GSAP reveal for lines and pill images
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || prefersReducedMotion()) return;

    const mq = window.matchMedia("(max-width: 767px)");
    if (!mq.matches || typeof IntersectionObserver === "undefined") return;

    const heading =
      scope.querySelector<HTMLElement>("#brand-statement-heading") ?? scope;
    const lines = scope.querySelectorAll<HTMLElement>(
      "[data-brand-statement-line]",
    );
    const pills = scope.querySelectorAll<HTMLElement>(
      "[data-brand-statement-pill]",
    );

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        if (lines.length) {
          gsap.fromTo(
            lines,
            { opacity: 0.2, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.1,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
          );
        }

        if (pills.length) {
          gsap.fromTo(
            pills,
            { scale: 0.55, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.55,
              stagger: 0.12,
              ease: "back.out(1.4)",
              clearProps: "transform,opacity",
            },
          );
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={scopeRef} className="contents">
      {children}
    </div>
  );
}
