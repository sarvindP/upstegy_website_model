"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { registerGsapPlugins, ScrollTrigger } from "@/lib/gsap";

type LenisProviderProps = {
  children: ReactNode;
};

export function LenisProvider({ children }: LenisProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      return;
    }

    registerGsapPlugins();
    ScrollTrigger.config({ ignoreMobileResize: true });

    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      anchors: true,
    });

    lenisRef.current = lenis;

    const onScroll = () => {
      ScrollTrigger.update();
    };

    let refreshTimer: number | undefined;
    const onOrientationOrResize = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 180);
    };

    lenis.on("scroll", onScroll);
    window.addEventListener("orientationchange", onOrientationOrResize);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("orientationchange", onOrientationOrResize);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (window.location.hash) return;

    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    ScrollTrigger.refresh();
  }, [pathname]);

  return <>{children}</>;
}
