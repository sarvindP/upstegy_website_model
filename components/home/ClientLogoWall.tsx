"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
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
];

const DESKTOP_ROWS = [
  { shift: 0 },
  { shift: 3 },
  { shift: 6 },
  { shift: 9 },
  { shift: 12 },
  { shift: 15 },
  { shift: 18 },
  { shift: 21 },
  { shift: 1 },
];

const LOGOS_PER_ROW_DESKTOP = 10;
const LOGOS_PER_ROW_MOBILE = 8;

function sequenceForRow(shift: number, count: number) {
  const offset = shift % LOGOS.length;
  const rotated = [...LOGOS.slice(offset), ...LOGOS.slice(0, offset)];
  return rotated.slice(0, count);
}

export function ClientLogoWall() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (LOGOS.length === 0) return null;

  const activeRows = isMobile ? DESKTOP_ROWS.slice(0, 3) : DESKTOP_ROWS;
  const logosPerRow = isMobile ? LOGOS_PER_ROW_MOBILE : LOGOS_PER_ROW_DESKTOP;

  return (
    <section
      className="client-logo-wall"
      aria-labelledby="client-logo-wall-heading"
    >
      <div className="client-logo-wall__scroller" aria-hidden>
        {activeRows.map((row, rowIndex) => {
          const sequence = sequenceForRow(row.shift, logosPerRow);
          return (
            <div className="client-logo-wall__row" key={rowIndex}>
              <div className="client-logo-wall__track">
                {[0, 1].map((copy) => (
                  <div
                    className="client-logo-wall__set"
                    key={copy}
                    aria-hidden={copy === 1 ? true : undefined}
                  >
                    {sequence.map((logo, index) => {
                      const accent =
                        !logo.opaqueLightBg && (rowIndex * 3 + index) % 6 === 2;
                      const delay = ((rowIndex * 5 + index * 2) % 9) * 0.65;
                      return (
                        <div
                          className={`client-logo-wall__logo${accent ? " client-logo-wall__logo--accent" : ""}${logo.opaqueLightBg ? " client-logo-wall__logo--opaque-bg" : ""}`}
                          style={
                            accent
                              ? ({ "--accent-delay": `${delay}s` } as CSSProperties)
                              : undefined
                          }
                          key={`${copy}-${logo.id}-${index}`}
                        >
                          <Image
                            src={logo.src}
                            alt=""
                            width={216}
                            height={88}
                            sizes="(max-width: 767px) 120px, 216px"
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
          );
        })}
      </div>
      <div className="client-logo-wall__scrim" aria-hidden />
      <div className="client-logo-wall__content hero-fold-gutter mx-auto w-full">
        <h2 id="client-logo-wall-heading" className="client-logo-wall__heading">
          <span className="client-logo-wall__heading-line">Just ask our</span>
          <span className="client-logo-wall__heading-line font-serif-display italic">
            clients.
          </span>
        </h2>
        <p className="client-logo-wall__copy">
          Founders, business owners, and leadership teams across Kerala, India,
          and the GCC rely on Upstegy for strategy, performance reviews, and
          clearer management systems.
        </p>
        <SharpCtaButton
          href="/insights"
          label="View Case Studies"
          variant="surface"
          className="client-logo-wall__cta"
        />
        <p className="sr-only">
          Client logos, including {LOGOS.map((logo) => logo.name).join(", ")}.
        </p>
      </div>
    </section>
  );
}
