import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let pluginsRegistered = false;

/** Register GSAP plugins once (client-safe). */
export function registerGsapPlugins(): void {
  if (pluginsRegistered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  pluginsRegistered = true;
}

export const homeMotion = {
  ease: "power2.out",
  easeInOut: "power2.inOut",
  duration: {
    heroBg: 1.05,
    heroChrome: 0.5,
    heroCopy: 0.5,
    scroll: 0.65,
  },
  stagger: {
    heroCopy: 0.07,
    row: 0.06,
    card: 0.08,
  },
  distance: {
    hero: 14,
    header: 10,
    scroll: 18,
  },
} as const;

export { gsap, ScrollTrigger };