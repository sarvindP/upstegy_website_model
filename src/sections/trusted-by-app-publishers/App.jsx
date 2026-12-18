"use client";

const CLIENT_LOGOS = [
  { id: "al-maskari", name: "Al Maskari", src: "/images/clients/al_maskari.png" },
  { id: "algebra", name: "Algebra Global School", src: "/images/clients/algebra.png" },
  { id: "amber-bloom", name: "Amber & Bloom", src: "/images/clients/Amber_%26_bloom.avif" },
  { id: "berry-sofas", name: "Berry Sofas", src: "/images/clients/berry_sofas.png" },
  { id: "dihliz", name: "Dihliz World School", src: "/images/clients/dihliz.png" },
  {
    id: "edufy",
    name: "Edufy Publications",
    src: "/images/clients/edufy.png",
    href: "/case-studies/edufy",
  },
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
  {
    id: "iame",
    name: "IAME",
    src: "/images/clients/iame.png",
    href: "/case-studies/iame",
  },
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
  {
    id: "amaala-global",
    name: "Amaala Global",
    src: "/images/clients/amaala-global.png",
    href: "/case-studies/amaala-global",
  },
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

const LOGO_ROWS = [0, 1, 2].map((rowIndex) =>
  CLIENT_LOGOS.filter((_, index) => index % 3 === rowIndex),
);

function Badge() {
  return (
    <span className="badge-position" aria-hidden="true">
      <span className="badge-sizer">
        Read case study
        <svg viewBox="0 0 24 24">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </span>
      <span className="badge">
        <span className="plus">
          <svg viewBox="0 0 12 12">
            <path d="M6 2.5v7M2.5 6h7" />
          </svg>
        </span>
        <span className="badge-label">
          Read case study
          <svg viewBox="0 0 24 24">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </span>
      </span>
    </span>
  );
}

export default function App() {
  return (
    <section className="trusted" aria-labelledby="trusted-heading">
      <div className="trusted-inner">
        <div className="intro">
          <h2 id="trusted-heading">
            Trusted by <span>growing businesses</span>{" "}
            <br />
            across India and the GCC
          </h2>
          <p className="intro-sub">
            100+ strategic engagements across education, retail, manufacturing,
            and services.
          </p>
        </div>

        <div className="publishers-marquee" aria-label="Client logos">
          {LOGO_ROWS.map((rowLogos, rowIndex) => (
            <div
              key={rowIndex}
              className={`marquee-row marquee-row--${rowIndex + 1}`}
            >
              <div className="marquee-track">
                {[0, 1].map((setIndex) => (
                  <div
                    key={setIndex}
                    className="marquee-set"
                    aria-hidden={setIndex === 1 || undefined}
                  >
                    {rowLogos.map((logo) => {
                      const Tag = logo.href ? "a" : "span";
                      return (
                        <Tag
                          key={`${setIndex}-${logo.id}`}
                          href={logo.href}
                          aria-label={
                            logo.href ? `${logo.name} case study` : undefined
                          }
                          className={`client-logo-item${logo.href ? " case-link" : ""}${logo.opaqueLightBg ? " is-opaque" : ""}`}
                        >
                          <span className="logo-wrap">
                            <img
                              src={logo.src}
                              alt={setIndex === 0 ? logo.name : ""}
                              loading="eager"
                              decoding="async"
                            />
                            {logo.href ? <Badge /> : null}
                          </span>
                        </Tag>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
