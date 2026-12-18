"use client";

import { useGSAP } from "@gsap/react";
import { useRef, type ReactNode } from "react";
import { gsap, registerGsapPlugins, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/prefers-reduced-motion";

type PriveHeroEntranceProps = {
  children: ReactNode;
};

export function PriveHeroEntrance({ children }: PriveHeroEntranceProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();

      const scope = scopeRef.current;
      if (!scope || prefersReducedMotion()) return;

      const heroSection = scope.querySelector<HTMLElement>(
        "[data-hero-fade-container]",
      );
      const bgInner = scope.querySelector<HTMLElement>("[data-hero-bg-inner]");
      const header = scope.querySelector<HTMLElement>(".site-header");
      const eyebrow = scope.querySelector<HTMLElement>("[data-hero-eyebrow]");
      const headlineLines = scope.querySelectorAll<HTMLElement>(
        ".hero-headline-line",
      );
      const supporting = scope.querySelector<HTMLElement>(
        "[data-hero-supporting]",
      );
      const ctas = scope.querySelectorAll<HTMLElement>("[data-hero-cta]");
      const scrollCue = scope.querySelector<HTMLElement>(
        "[data-hero-scroll-cue]",
      );

      const tl = gsap.timeline({
        defaults: { ease: "power3.out", overwrite: "auto" },
      });

      // 1. Reveal the hero section from top to bottom
      if (heroSection) {
        tl.fromTo(
          heroSection,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.85,
            ease: "power3.inOut",
            clearProps: "clipPath",
          },
          0,
        );
      }

      if (bgInner) {
        tl.fromTo(
          bgInner,
          { scale: 1.04 },
          {
            scale: 1,
            transformOrigin: "center center",
            duration: 1.0,
            ease: "power2.out",
            clearProps: "transform",
          },
          0,
        );
      }

      // 2. After the hero section reveals, reveal the navbar and text
      const textStart = 0.78;

      if (header) {
        tl.fromTo(
          header,
          { autoAlpha: 0, y: -8 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            clearProps: "opacity,visibility,transform",
          },
          textStart,
        );
      }

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            clearProps: "opacity,visibility,transform",
          },
          textStart + 0.04,
        );
      }

      if (headlineLines.length) {
        tl.fromTo(
          headlineLines,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.09,
            clearProps: "opacity,visibility,transform",
          },
          textStart + 0.1,
        );
      }

      if (supporting) {
        tl.fromTo(
          supporting,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            clearProps: "opacity,visibility,transform",
          },
          textStart + 0.22,
        );
      }

      if (ctas.length) {
        tl.fromTo(
          ctas,
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.07,
            clearProps: "opacity,visibility,transform",
          },
          textStart + 0.3,
        );
      }

      if (scrollCue) {
        tl.fromTo(
          scrollCue,
          { autoAlpha: 0, y: 8 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            clearProps: "opacity,visibility,transform",
          },
          textStart + 0.38,
        );
      }

      ScrollTrigger.refresh();

      return () => {
        tl.kill();
      };
    },
    { scope: scopeRef },
  );

  return (
    <div ref={scopeRef} className="contents">
      {children}
    </div>
  );
}
