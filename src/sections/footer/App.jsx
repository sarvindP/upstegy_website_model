import Link from "next/link";
import {
  HiOutlineChevronDoubleRight,
  HiOutlineEnvelope,
  HiOutlinePhone,
} from "react-icons/hi2";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { displayContactEmail, displayContactPhone } from "@/lib/contact-display";
import { siteConfig } from "@/lib/site-config";
import "./style.css";

function ArrowUpRightIcon() {
  return (
    <svg
      className="dw-footer__arrow"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function RollingLabel({ label }) {
  return (
    <span className="dw-footer__roll-clip">
      <span className="dw-footer__roll-track">
        <span className="dw-footer__roll-line">{label}</span>
        <span
          className="dw-footer__roll-line dw-footer__roll-line--clone"
          aria-hidden="true"
        >
          {label}
        </span>
      </span>
    </span>
  );
}

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  const email = displayContactEmail();
  const phone = displayContactPhone();
  const socials = siteConfig.social.filter(
    (item) => item.href && item.href.startsWith("http")
  );

  return (
    <div className="footer-root">
      <footer className="dw-footer">
        <div className="dw-footer__inner">
          <div className="dw-footer__top">
            <p className="dw-footer__eyebrow">
              <span>Contact Us</span>
            </p>
            <h2 className="dw-footer__headline">
              <span className="dw-footer__headline-strong">
                Interested in{" "}
                <span className="dw-footer__headline-italic">
                  working together,
                </span>
              </span>{" "}
              <span className="dw-footer__headline-muted">
                sharpening your strategy or simply learning more?
              </span>
              <HiOutlineChevronDoubleRight
                className="dw-footer__headline-chevrons"
                aria-hidden="true"
              />
            </h2>
          </div>

          <div className="dw-footer__middle">
            <div className="dw-footer__contact">
              <span className="dw-footer__contact-label">
                Contact Upstegy at:
              </span>
              {email ? (
                <a className="dw-footer__email" href={`mailto:${email}`}>
                  <HiOutlineEnvelope
                    className="dw-footer__contact-icon"
                    aria-hidden="true"
                  />
                  <span>{email}</span>
                  <ArrowUpRightIcon />
                </a>
              ) : null}
              {phone ? (
                <a
                  className="dw-footer__phone"
                  href={`tel:${phone.replace(/\s/g, "")}`}
                >
                  <HiOutlinePhone
                    className="dw-footer__contact-icon"
                    aria-hidden="true"
                  />
                  <span>{phone}</span>
                </a>
              ) : null}
            </div>

            <nav className="dw-footer__nav" aria-label="Footer navigation">
              <ul>
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="dw-footer__nav-link">
                      <RollingLabel label={link.label} />
                    </Link>
                  </li>
                ))}
                <li>
                  <SharpCtaButton
                    href="/contact"
                    label="Contact"
                    variant="surface"
                    size="sm"
                  />
                </li>
              </ul>
            </nav>
          </div>

          <div className="dw-footer__bottom">
            <div className="dw-footer__legal">
              <p className="dw-footer__copyright">
                © {CURRENT_YEAR} {siteConfig.legalName}. All rights reserved.
              </p>
              <div className="dw-footer__legal-links">
                {legalLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="dw-footer__meta-link"
                  >
                    <RollingLabel label={link.label} />
                  </Link>
                ))}
              </div>
            </div>

            <div className="dw-footer__socials" aria-label="Social links">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dw-footer__meta-link"
                >
                  <RollingLabel label={item.label} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
