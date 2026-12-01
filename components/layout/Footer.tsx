import Image from "next/image";
import Link from "next/link";
import {
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlinePhone,
} from "react-icons/hi2";
import { HeroMarquee } from "@/components/home/HeroMarquee";
import { BrandStar } from "@/components/ui/BrandStar";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import {
  displayContactEmail,
  displayContactPhone,
} from "@/lib/contact-display";
import { footerLinkColumns, type FooterLink } from "@/lib/footer-sections";
import { siteConfig } from "@/lib/site-config";

const year = new Date().getFullYear();

function FooterItem({ link }: { link: FooterLink }) {
  if (!link.href) {
    return <span>{link.label}</span>;
  }

  return <Link href={link.href}>{link.label}</Link>;
}

export function Footer() {
  const email = displayContactEmail();
  const phone = displayContactPhone();

  return (
    <footer className="site-footer mt-auto w-full">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link href="/" className="inline-block">
              <Image
                src="/logos/logo_white.svg"
                alt={siteConfig.businessName}
                width={160}
                height={40}
                unoptimized
                className="h-9 w-auto"
              />
            </Link>
            <p className="site-footer__blurb">
              Real Plans. Real Strategy. Business and management consulting
              from Calicut, Kerala, for India and the GCC.
            </p>
          </div>

          {footerLinkColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="site-footer__column-title">
                <BrandStar size={14} className="site-footer__star" />
                <span>{column.title}</span>
              </p>
              <ul className="site-footer__links">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <FooterItem link={link} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="site-footer__contact-col">
            <p className="site-footer__column-title">
              <BrandStar size={14} className="site-footer__star" />
              <span>Contact</span>
            </p>
            <ul className="site-footer__links site-footer__contact-list">
              <li>
                <span className="site-footer__contact-item">
                  <HiOutlineMapPin
                    className="site-footer__contact-icon"
                    aria-hidden
                  />
                  <span>Calicut, Kerala, India</span>
                </span>
              </li>
              {phone ? (
                <li>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="site-footer__contact-item"
                  >
                    <HiOutlinePhone
                      className="site-footer__contact-icon"
                      aria-hidden
                    />
                    <span>{phone}</span>
                  </a>
                </li>
              ) : null}
              {email ? (
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="site-footer__contact-item"
                  >
                    <HiOutlineEnvelope
                      className="site-footer__contact-icon"
                      aria-hidden
                    />
                    <span>{email}</span>
                  </a>
                </li>
              ) : null}
            </ul>
            <div className="site-footer__cta-wrap">
              <SharpCtaButton
                href="/book-a-strategy-call"
                label="Book a strategy call"
                variant="surface"
                size="sm"
                className="site-footer__cta"
              />
            </div>
          </div>
        </div>

        <p className="site-footer__copyright">
          © {year} Upstegy Consulting LLP. All rights reserved.
        </p>
      </div>
      <HeroMarquee variant="footer" />
    </footer>
  );
}
