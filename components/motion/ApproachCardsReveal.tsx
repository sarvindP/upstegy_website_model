"use client";

import { useGSAP } from "@gsap/react";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/prefers-reduced-motion";

type ApproachCardsRevealProps = {
  children: ReactNode;
  className?: string;
};

export function ApproachCardsReveal({
  children,
  className = "",
}: ApproachCardsRevealProps) {
  const listRef = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();

      const list = listRef.current;
      if (!list || prefersReducedMotion()) return;

      const cards = list.querySelectorAll<HTMLElement>("[data-approach-card]");
      if (!cards.length) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          cards,
          {
            autoAlpha: 0,
            y: 80,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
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

      return () => mm.revert();
    },
    { scope: listRef },
  );

  useEffect(() => {
    const list = listRef.current;
    if (!list || prefersReducedMotion()) return;

    const mq = window.matchMedia("(max-width: 767px)");
    if (!mq.matches || typeof IntersectionObserver === "undefined") return;

    const cards = Array.from(
      list.querySelectorAll<HTMLElement>("[data-approach-card]"),
    );
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const card = entry.target as HTMLElement;
          observer.unobserve(card);

          gsap.fromTo(
            card,
            {
              autoAlpha: 0,
              y: 56,
            },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "opacity,visibility,transform",
            },
          );
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" },
    );

    cards.forEach((card) => observer.observe(card));

    return () => {
      cards.forEach((card) => observer.unobserve(card));
      observer.disconnect();
    };
  }, []);

  return (
    <ol ref={listRef} className={className}>
      {children}
    </ol>
  );
}
