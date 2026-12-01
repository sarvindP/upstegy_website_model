"use client";

import { useGSAP } from "@gsap/react";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, registerGsapPlugins, homeMotion } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/prefers-reduced-motion";

type HomeScrollRevealsProps = {
  children: ReactNode;
};

export function HomeScrollReveals({ children }: HomeScrollRevealsProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  // Desktop (>= 768px): GSAP ScrollTrigger
  useGSAP(
    () => {
      registerGsapPlugins();

      const scope = scopeRef.current;
      if (!scope || prefersReducedMotion()) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const scrollFrom = {
          autoAlpha: 0,
          y: homeMotion.distance.scroll,
        };
        const scrollTo = {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          ease: homeMotion.ease,
          clearProps: "opacity,visibility,transform",
        };

        scope.querySelectorAll<HTMLElement>("[data-scroll-intro]").forEach((intro) => {
          gsap.fromTo(intro, scrollFrom, {
            ...scrollTo,
            scrollTrigger: {
              trigger: intro,
              start: "top 95%",
              once: true,
            },
          });
        });

        scope.querySelectorAll<HTMLElement>("[data-scroll-stagger]").forEach((list) => {
          const items = list.querySelectorAll<HTMLElement>("[data-scroll-item]");
          if (!items.length) return;

          gsap.fromTo(items, scrollFrom, {
            ...scrollTo,
            stagger: 0.04,
            scrollTrigger: {
              trigger: list,
              start: "top 94%",
              once: true,
            },
          });
        });

        scope.querySelectorAll<HTMLElement>("[data-scroll-mask]").forEach((visual) => {
          gsap.fromTo(
            visual,
            {
              autoAlpha: 0.9,
              y: 12,
              clipPath: "inset(0% 0% 10% 0%)",
            },
            {
              autoAlpha: 1,
              y: 0,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.5,
              ease: homeMotion.easeInOut,
              clearProps: "opacity,visibility,transform,clipPath",
              scrollTrigger: {
                trigger: visual,
                start: "top 95%",
                once: true,
              },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  // Mobile (< 768px): IntersectionObserver + GSAP for reliable touch-scroll reveals
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || prefersReducedMotion()) return;

    const mq = window.matchMedia("(max-width: 767px)");
    if (!mq.matches || typeof IntersectionObserver === "undefined") return;

    const observed = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          observer.unobserve(target);

          if (target.hasAttribute("data-scroll-stagger")) {
            const items = target.querySelectorAll<HTMLElement>("[data-scroll-item]");
            if (items.length) {
              gsap.fromTo(
                items,
                { opacity: 0, y: 16 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.45,
                  stagger: 0.05,
                  ease: homeMotion.ease,
                  clearProps: "opacity,transform",
                },
              );
            }
            return;
          }

          gsap.fromTo(
            target,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.48,
              ease: homeMotion.ease,
              clearProps: "opacity,transform",
            },
          );
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -32px 0px" },
    );

    scope
      .querySelectorAll<HTMLElement>(
        "[data-scroll-intro], [data-scroll-stagger], [data-scroll-mask]",
      )
      .forEach((el) => {
        observed.add(el);
        observer.observe(el);
      });

    return () => {
      observed.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={scopeRef} className="contents">
      {children}
    </div>
  );
}
