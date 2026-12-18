"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiChevronDown, HiXMark } from "react-icons/hi2";
import { NavLink } from "@/components/NavLink";
import { IndustriesNavDropdown } from "@/components/layout/IndustriesNavDropdown";
import { ServicesNavDropdown } from "@/components/layout/ServicesNavDropdown";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { mainNavLinks } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";
import type { Route } from "next";
import type { RefObject } from "react";

type MobileNavMenuProps = {
  panelId: string;
  open: boolean;
  onClose: () => void;
  panelRef?: RefObject<HTMLElement | null>;
};

const { accentNavLink, headerCta, hero } = siteConfig;

function mobileMenuLocation(): string {
  const city = siteConfig.address.city;
  const region = siteConfig.address.region;
  const lineOne = [city, region].filter(Boolean).join(", ");
  return [lineOne, "India & GCC"].filter(Boolean).join("\n");
}

export function MobileNavMenu({
  panelId,
  open,
  onClose,
  panelRef,
}: MobileNavMenuProps) {
  const pathname = usePathname();

  if (!open) return null;

  return (
    <nav
      ref={panelRef}
      id={panelId}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Primary mobile menu"
      className="site-header-mobile-menu lg:hidden"
    >
      <div className="site-header-mobile-menu__top hero-fold-gutter">
        <Link
          href="/"
          className="inline-flex items-center"
          onClick={onClose}
        >
          <Image
            src="/logos/logo_white.svg"
            alt={siteConfig.businessName}
            width={150}
            height={38}
            unoptimized
            className="h-8 w-auto"
          />
        </Link>
        <button
          type="button"
          className="btn btn-sharp btn-sharp--surface btn-sharp--sm site-header-mobile-menu__close"
          onClick={onClose}
        >
          <span className="btn-sharp__label">Close</span>
          <span className="btn-sharp__icon" aria-hidden>
            <HiXMark className="size-[1.125rem]" />
          </span>
        </button>
      </div>

      <div className="site-header-mobile-menu__scroll hero-fold-gutter">
        <ul className="site-header-mobile-menu__links">
          {mainNavLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                {item.href === "/services" && item.showMenuChevron ? (
                  <ServicesNavDropdown
                    navLinkClass="site-header-mobile-menu__link"
                    onLightBar={false}
                    layout="mobile-menu"
                    onNavigate={onClose}
                  />
                ) : item.href === "/industries" && item.showMenuChevron ? (
                  <IndustriesNavDropdown
                    navLinkClass="site-header-mobile-menu__link"
                    onLightBar={false}
                    layout="mobile-menu"
                    onNavigate={onClose}
                  />
                ) : (
                  <Link
                    href={item.href}
                    className={`site-header-mobile-menu__link ${
                      active ? "!text-[#8fb3ff] font-medium" : ""
                    }`}
                    aria-current={active ? "page" : undefined}
                    onClick={onClose}
                  >
                    <span>{item.label}</span>
                    {item.showMenuChevron ? (
                      <HiChevronDown className="size-5 shrink-0 opacity-80" aria-hidden />
                    ) : null}
                  </Link>
                )}
              </li>
            );
          })}
          <li>
            <NavLink
              href={accentNavLink.href}
              label={accentNavLink.label}
              className="nav-link-prive site-header-mobile-menu__link site-header-mobile-menu__link--prive"
              clipClassName="nav-prive-clip"
              labelClassName="nav-prive-text"
              onClick={onClose}
            />
          </li>
          <li>
            <Link
              href="/contact"
              className={`site-header-mobile-menu__link ${
                pathname === "/contact" ? "!text-[#8fb3ff] font-medium" : ""
              }`}
              aria-current={pathname === "/contact" ? "page" : undefined}
              onClick={onClose}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>

      <div className="site-header-mobile-menu__footer hero-fold-gutter">
        <SharpCtaButton
          href={(hero.primaryCta.href ?? headerCta.href) as Route}
          label={hero.primaryCta.label}
          variant="surface"
          className="site-header-mobile-menu__cta w-full"
        />
        <p className="site-header-mobile-menu__locale">{mobileMenuLocation()}</p>
      </div>
    </nav>
  );
}