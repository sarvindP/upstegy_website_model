"use client";

import { useGSAP } from "@gsap/react";
import { useRef, type ReactNode } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";

type HeroScrollFadeProps = {
  children: ReactNode;
  className?: string;
  /** Scroll distance in pixels over which the hero fades from opacity 1 to 0. */
  scrollDistance?: number;
  /** Scrub from full-bleed (width/height 100%, top 0) into a contained rounded frame before fading out. */
  morphToContained?: boolean;
};

export function HeroScrollFade({
  children,
  className = "",
  scrollDistance = 600,
  morphToContained = false,
}: HeroScrollFadeProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();

      const container = containerRef.current;
      if (!container) return;

      const fadeTarget =
        container.querySelector<HTMLElement>("[data-hero-fade-container]") ??
        container;
      const contentTargets = container.querySelectorAll<HTMLElement>(
        "[data-hero-fade-content]",
      );
      const copyTarget = container.querySelector<HTMLElement>(
        "[data-hero-fade-copy]",
      );

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: () => `+=${Math.min(scrollDistance, window.innerHeight)}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        if (morphToContained) {
          const targetRadius = window.innerWidth >= 640 ? 32 : 24;
          tl.fromTo(
            fadeTarget,
            {
              scale: 1,
              borderRadius: 0,
              transformOrigin: "center center",
            },
            {
              scale: 0.955,
              borderRadius: targetRadius,
              force3D: true,
              ease: "none",
              duration: 0.55,
            },
            0,
          );

          const opacityTargets =
            contentTargets.length > 0
              ? Array.from(contentTargets)
              : copyTarget
                ? [copyTarget]
                : [];

          if (opacityTargets.length > 0) {
            tl.fromTo(
              opacityTargets,
              { opacity: 1 },
              {
                opacity: 0,
                ease: "none",
                duration: 0.65,
              },
              0.35,
            );
          }
        } else {
          tl.fromTo(
            fadeTarget,
            { opacity: 1 },
            {
              opacity: 0,
              ease: "none",
            },
            0,
          );
        }

        if (copyTarget) {
          tl.fromTo(
            copyTarget,
            { y: 0, scale: 1 },
            {
              y: -24,
              scale: 0.98,
              transformOrigin: "center center",
              force3D: true,
              ease: "none",
              duration: morphToContained ? 0.65 : 1,
            },
            morphToContained ? 0.35 : 0,
          );
        }

        return () => {
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [scrollDistance, morphToContained] },
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
