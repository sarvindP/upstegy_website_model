"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/prefers-reduced-motion";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";

type ClientLogo = {
  id: string;
  name: string;
  src: string;
  opaqueLightBg?: boolean;
};

const LOGOS: ClientLogo[] = [
  { id: "al-maskari", name: "Al Maskari", src: "/images/clients/al_maskari.png" },
  { id: "algebra", name: "Algebra Global School", src: "/images/clients/algebra.png" },
  { id: "amber-bloom", name: "Amber & Bloom", src: "/images/clients/Amber_%26_bloom.avif" },
  { id: "berry-sofas", name: "Berry Sofas", src: "/images/clients/berry_sofas.png" },
  { id: "dihliz", name: "Dihliz World School", src: "/images/clients/dihliz.png" },
  { id: "edufy", name: "Edufy Publications", src: "/images/clients/edufy.png" },
  {
    id: "fabikon",
    name: "Fabikon Building Technologies",
    src: "/images/clients/fabikon-structural-engineering-company-kerala.jpg",
    opaqueLightBg: true,
  },
  { id: "fineporio", name: "Fineporio Tile Store", src: "/images/clients/fineporio.png" },
  {
    id: "hal-and-als",
    name: "Hal & Al's",
    src: "/images/clients/Made%20With%20Love_%20Hal%20%26%20Al%E2%80%99s%20Badge.png",
  },
  { id: "iame", name: "IAME", src: "/images/clients/iame.png" },
  { id: "insocia", name: "Insocia", src: "/images/clients/Insocia.svg" },
  { id: "iset", name: "ISET", src: "/images/clients/iset.png" },
  { id: "just-nuts", name: "Just Nuts", src: "/images/clients/just_nuts.svg" },
  { id: "juza", name: "Juza", src: "/images/clients/juza-logo.avif" },
  { id: "learnfidence", name: "Learnfidence", src: "/images/clients/Learnfidence.webp" },
  { id: "lychka", name: "Lychka", src: "/images/clients/lychka.png" },
  {
    id: "mahe-tiles",
    name: "Mahe Tiles Depot",
    src: "/images/clients/Mahe_tiles_depot.jpeg",
    opaqueLightBg: true,
  },
  { id: "meyfo", name: "Meyfo", src: "/images/clients/meyfo.png" },
  { id: "orchid-grill", name: "Orchid Grill House", src: "/images/clients/orchid_grill_house.png" },
  { id: "samsar", name: "Samsar", src: "/images/clients/samsar.png" },
  { id: "texora", name: "Texora", src: "/images/clients/texora.png" },
  { id: "tfc", name: "TFC", src: "/images/clients/tfc_logo_cc.png" },
  { id: "veg-urban", name: "Veg Urban", src: "/images/clients/veg_urban.png" },
  { id: "amaala-global", name: "Amaala Global", src: "/images/clients/amaala-global.png" },
  {
    id: "goodwill",
    name: "Goodwill Shoes & Bags",
    src: "/images/clients/Goodwill%20Shoes%20%26%20Bags%20Logo.png",
  },
  {
    id: "home-craves",
    name: "Home Craves",
    src: "/images/clients/Home%20Craves%20Purple%20Sticker%20Logo.png",
  },
  {
    id: "kiddyfly",
    name: "KiddyFly",
    src: "/images/clients/Kiddyfly%20Playful%20Rainbow%20Logo.png",
  },
  {
    id: "mamber-bloom",
    name: "Mamber & Bloom",
    src: "/images/clients/Mamber%20%26%20Bloom%20Floral%20Emblem.png",
  },
  {
    id: "almusafir",
    name: "Almusafir",
    src: "/images/clients/Olive-Green%20Arabic%20Travel%20Logo.png",
  },
  {
    id: "peixun",
    name: "Peixun School of Research & Training",
    src: "/images/clients/Peixun%20Research%20%26%20Training%20Logo.png",
  },
];

const LOGO_COLUMNS: ClientLogo[][] = [0, 1, 2, 3].map((colIndex) =>
  LOGOS.filter((_, index) => index % 4 === colIndex),
);

export function ClientLogoWall() {
  const sectionRef = useRef<HTMLElement>(null);
  const colRefs = useRef<Array<HTMLDivElement | null>>([null, null, null, null]);

  useGSAP(
    () => {
      registerGsapPlugins();

      const section = sectionRef.current;
      const cols = colRefs.current.filter((el): el is HTMLDivElement => el !== null);
      if (!section || cols.length !== 4 || prefersReducedMotion()) return;

      const durations = [28, 32, 26, 30];
      const tweens = cols.map((col, index) => {
        const movesDown = index % 2 === 0;
        return gsap.fromTo(
          col,
          { yPercent: movesDown ? -50 : 0 },
          {
            yPercent: movesDown ? 0 : -50,
            duration: durations[index],
            ease: "none",
            repeat: -1,
            force3D: true,
          },
        );
      });

      let resetCall: gsap.core.Tween | null = null;
      const st = ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const boost = gsap.utils.clamp(-3.5, 3.5, self.getVelocity() / 500);
          const targetScale = 1 + boost;

          tweens.forEach((tween) => {
            gsap.to(tween, {
              timeScale: targetScale,
              duration: 0.15,
              overwrite: true,
            });
          });

          resetCall?.kill();
          resetCall = gsap.delayedCall(0.18, () => {
            tweens.forEach((tween) => {
              gsap.to(tween, {
                timeScale: 1,
                duration: 0.65,
                ease: "power2.out",
                overwrite: true,
              });
            });
          });
        },
      });

      return () => {
        resetCall?.kill();
        st.kill();
        tweens.forEach((tween) => tween.kill());
      };
    },
    { scope: sectionRef },
  );

  if (LOGOS.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className="client-logo-wall"
      aria-labelledby="client-logo-wall-heading"
    >
      <div className="client-logo-wall__inner hero-fold-gutter mx-auto w-full">
        <div className="client-logo-wall__content" data-scroll-intro>
          <h2 id="client-logo-wall-heading" className="client-logo-wall__heading">
            <span className="client-logo-wall__heading-line">The Businesses</span>
            <span className="client-logo-wall__heading-line font-serif-display italic">
              We Advise
            </span>
          </h2>
          <p className="client-logo-wall__copy">
            Upstegy advises founders, business owners, and leadership teams
            across India and the GCC. We help them set strategic priorities,
            review business performance, and put clearer management systems in
            place.
          </p>
          <SharpCtaButton
            href="/insights"
            label="View Case Studies"
            variant="surface"
            className="client-logo-wall__cta"
          />
        </div>

        <div className="client-logo-wall__viewport">
          <div className="client-logo-wall__grid">
            {LOGO_COLUMNS.map((columnLogos, colIndex) => (
              <div className="client-logo-wall__col" key={colIndex}>
                <div
                  ref={(el) => {
                    colRefs.current[colIndex] = el;
                  }}
                  className="client-logo-wall__track"
                >
                  {[0, 1].map((setIndex) => (
                    <div
                      className="client-logo-wall__set"
                      aria-hidden={setIndex === 1 || undefined}
                      key={setIndex}
                    >
                      {columnLogos.map((logo, logoIndex) => {
                        const accentDelay = `${(((colIndex * 3 + logoIndex) * 0.9) % 5.6).toFixed(2)}s`;
                        return (
                          <div
                            className={`client-logo-wall__logo${logo.opaqueLightBg ? " client-logo-wall__logo--opaque-bg" : " client-logo-wall__logo--accent"}`}
                            style={
                              logo.opaqueLightBg
                                ? undefined
                                : ({ "--accent-delay": accentDelay } as React.CSSProperties)
                            }
                            key={`${setIndex}-${logo.id}`}
                          >
                            <Image
                              src={logo.src}
                              alt={setIndex === 0 ? logo.name : ""}
                              width={180}
                              height={72}
                              sizes="(max-width: 767px) 96px, 160px"
                              loading="eager"
                              decoding="async"
                              unoptimized
                              className="client-logo-wall__image"
                            />
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
