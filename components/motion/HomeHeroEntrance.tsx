"use client";

import { useGSAP } from "@gsap/react";
import { useRef, type ReactNode } from "react";
import { gsap, registerGsapPlugins, homeMotion, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/prefers-reduced-motion";

type HomeHeroEntranceProps = {
  children: ReactNode;
};

export function HomeHeroEntrance({ children }: HomeHeroEntranceProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();

      const scope = scopeRef.current;
      if (!scope || prefersReducedMotion()) return;

      const bgMedia = scope.querySelector<HTMLElement>("[data-hero-bg-media]");
      const bgInner = scope.querySelector<HTMLElement>("[data-hero-bg-inner]");
      const header = scope.querySelector<HTMLElement>(".site-header");
      const eyebrow = scope.querySelector<HTMLElement>("[data-hero-eyebrow]");
      const headlineLines = scope.querySelectorAll<HTMLElement>(".hero-headline-line");
      const supporting = scope.querySelector<HTMLElement>("[data-hero-supporting]");
      const ctas = scope.querySelectorAll<HTMLElement>("[data-hero-cta]");
      const marquee = scope.querySelector<HTMLElement>("[data-hero-marquee]");

      const copyTargets = [
        eyebrow,
        ...Array.from(headlineLines),
        supporting,
        ...Array.from(ctas),
      ].filter(Boolean) as HTMLElement[];

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: homeMotion.ease, overwrite: "auto" },
        });

        if (bgMedia) {
          tl.from(
            bgMedia,
            {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: homeMotion.duration.heroBg,
              ease: homeMotion.easeInOut,
              clearProps: "clipPath",
            },
            0,
          );
        }
        if (bgInner) {
          tl.from(
            bgInner,
            {
              scale: 1.045,
              transformOrigin: "center center",
              duration: homeMotion.duration.heroBg + 0.15,
              clearProps: "transform",
            },
            0,
          );
        }
        if (header) {
          tl.from(
            header,
            {
              autoAlpha: 0,
              y: homeMotion.distance.header,
              duration: homeMotion.duration.heroChrome,
              clearProps: "opacity,visibility,transform",
            },
            0.12,
          );
        }
        if (eyebrow) {
          tl.from(
            eyebrow,
            {
              autoAlpha: 0,
              y: homeMotion.distance.hero,
              duration: homeMotion.duration.heroCopy,
              clearProps: "opacity,visibility,transform",
            },
            0.28,
          );
        }
        if (headlineLines.length) {
          tl.from(
            headlineLines,
            {
              autoAlpha: 0,
              y: homeMotion.distance.hero,
              duration: homeMotion.duration.heroCopy,
              stagger: homeMotion.stagger.heroCopy,
              clearProps: "opacity,visibility,transform",
            },
            0.34,
          );
        }
        if (supporting) {
          tl.from(
            supporting,
            {
              autoAlpha: 0,
              y: homeMotion.distance.hero,
              duration: homeMotion.duration.heroCopy,
              clearProps: "opacity,visibility,transform",
            },
            0.48,
          );
        }
        if (ctas.length) {
          tl.from(
            ctas,
            {
              autoAlpha: 0,
              y: homeMotion.distance.hero,
              duration: homeMotion.duration.heroCopy,
              stagger: homeMotion.stagger.heroCopy,
              clearProps: "opacity,visibility,transform",
            },
            0.54,
          );
        }
      });

      mm.add("(max-width: 767px)", () => {
        if (copyTargets.length) {
          gsap.from(copyTargets, {
            opacity: 0,
            y: 10,
            duration: 0.42,
            stagger: 0.05,
            ease: homeMotion.ease,
            clearProps: "opacity,transform",
          });
        }
      });

      if (marquee) {
        const rect = marquee.getBoundingClientRect();
        const inViewOnLoad =
          rect.top < window.innerHeight * 0.98 && rect.bottom > 0;

        if (inViewOnLoad) {
          gsap.from(marquee, {
            opacity: 0,
            y: 10,
            duration: 0.45,
            ease: homeMotion.ease,
            clearProps: "opacity,transform",
          });
        } else {
          gsap.from(marquee, {
            opacity: 0,
            y: 12,
            duration: 0.45,
            ease: homeMotion.ease,
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: marquee,
              start: "top 98%",
              once: true,
            },
          });
        }
      }

      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return (
    <div ref={scopeRef} className="contents">
      {children}
    </div>
  );
}
