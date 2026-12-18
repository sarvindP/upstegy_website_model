import Image from "next/image";
import { brandStatementEyebrow } from "@/lib/home-sections";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export function BrandStatementSection() {
  return (
    <section
      id="brand-statement"
      className="home-brand-statement home-brand-statement--reveal"
      style={{ backgroundColor: "#f4f4f4", backgroundImage: "none" }}
      aria-labelledby="brand-statement-heading"
    >
      <div className="home-brand-statement__inner">
        <header className="home-brand-statement__mast">
          <SectionEyebrow
            className="section-eyebrow--static-star eyebrow-muted"
            style={{ backgroundColor: "#e4e4e4" }}
          >
            {brandStatementEyebrow}
          </SectionEyebrow>
        </header>

        <h2 id="brand-statement-heading" className="home-brand-statement__copy">
          <span
            className="home-brand-statement__line"
            data-brand-statement-line
          >
            Clear thinking{" "}
            <span
              className="home-brand-statement__pill"
              data-brand-statement-pill
              aria-hidden="true"
            >
              <Image
                src="/images/IMG_5939.JPG"
                alt=""
                fill
                sizes="220px"
                className="object-cover"
              />
            </span>{" "}
            leads to{" "}
            <span className="home-brand-statement__emphasis">
              better business decisions
            </span>
            .
          </span>
          <span
            className="home-brand-statement__line"
            data-brand-statement-line
          >
            Based in Calicut, Kerala, Upstegy works with founders,
          </span>
          <span
            className="home-brand-statement__line"
            data-brand-statement-line
          >
            business owners{" "}
            <span
              className="home-brand-statement__pill"
              data-brand-statement-pill
              aria-hidden="true"
            >
              <Image
                src="/images/PHOTO-2025-12-17-17-22-16.jpg"
                alt=""
                fill
                sizes="220px"
                className="object-cover"
              />
            </span>{" "}
            and leadership teams across India and the GCC
          </span>
          <span
            className="home-brand-statement__line"
            data-brand-statement-line
          >
            to{" "}
            <span className="home-brand-statement__emphasis">
              clarify priorities
            </span>
            , strengthen performance{" "}
            <span
              className="home-brand-statement__pill"
              data-brand-statement-pill
              aria-hidden="true"
            >
              <Image
                src="/images/0ac98a57-b984-42a6-94b5-a4b319193139.JPG"
                alt=""
                fill
                sizes="110px"
                className="object-cover"
              />
            </span>{" "}
            and plan for the future.
          </span>
        </h2>
      </div>
    </section>
  );
}
