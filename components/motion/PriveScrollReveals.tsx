"use client";

import { useGSAP } from "@gsap/react";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/prefers-reduced-motion";

type PriveScrollRevealsProps = {
  children: ReactNode;
};

export function PriveScrollReveals({ children }: PriveScrollRevealsProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  // Desktop (>= 768px): GSAP ScrollTrigger staggered line/block fade reveals
  useGSAP(
    () => {
      registerGsapPlugins();

      const scope = scopeRef.current;
      if (!scope || prefersReducedMotion()) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        scope
          .querySelectorAll<HTMLElement>("[data-scroll-intro]")
          .forEach((intro) => {
            const explicitLines =
              intro.querySelectorAll<HTMLElement>("[data-reveal-line]");
            const targets =
              explicitLines.length > 0
                ? Array.from(explicitLines)
                : (Array.from(intro.children) as HTMLElement[]);

            if (!targets.length) return;

            gsap.fromTo(
              targets,
              {
                autoAlpha: 0,
                y: 22,
              },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.72,
                stagger: 0.1,
                ease: "power3.out",
                clearProps: "opacity,visibility,transform",
                scrollTrigger: {
                  trigger: intro,
                  start: "top 88%",
                  once: true,
                },
              },
            );
          });

        scope
          .querySelectorAll<HTMLElement>("[data-scroll-stagger]")
          .forEach((list) => {
            const items = list.querySelectorAll<HTMLElement>("[data-scroll-item]");
            if (!items.length) return;

            gsap.fromTo(
              items,
              {
                autoAlpha: 0,
                y: 24,
              },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.06,
                ease: "power3.out",
                clearProps: "opacity,visibility,transform",
                scrollTrigger: {
                  trigger: list,
                  start: "top 88%",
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

  // Mobile (< 768px): IntersectionObserver + GSAP staggered fade reveals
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
            const items =
              target.querySelectorAll<HTMLElement>("[data-scroll-item]");
            if (items.length) {
              gsap.fromTo(
                items,
                { opacity: 0, y: 18 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.58,
                  stagger: 0.06,
                  ease: "power3.out",
                  clearProps: "opacity,transform",
                },
              );
            }
            return;
          }

          const explicitLines =
            target.querySelectorAll<HTMLElement>("[data-reveal-line]");
          const children =
            explicitLines.length > 0
              ? Array.from(explicitLines)
              : (Array.from(target.children) as HTMLElement[]);

          if (children.length) {
            gsap.fromTo(
              children,
              { opacity: 0, y: 18 },
              {
                opacity: 1,
                y: 0,
                duration: 0.62,
                stagger: 0.09,
                ease: "power3.out",
                clearProps: "opacity,transform",
              },
            );
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    scope
      .querySelectorAll<HTMLElement>("[data-scroll-intro], [data-scroll-stagger]")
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
