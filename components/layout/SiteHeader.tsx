"use client";

import Image from "next/image";
import Link from "next/link";
import { NavLink } from "@/components/NavLink";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { HiArrowUpRight, HiBars3, HiEnvelope, HiPhone, HiXMark } from "react-icons/hi2";
import { MobileNavMenu } from "@/components/layout/MobileNavMenu";
import { IndustriesNavDropdown } from "@/components/layout/IndustriesNavDropdown";
import { ServicesNavDropdown } from "@/components/layout/ServicesNavDropdown";
import { mainNavLinks } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";
import {
  displayContactEmail,
  displayContactPhone,
  isUsableHref,
} from "@/lib/contact-display";
import { useLockBodyScroll } from "@/lib/use-lock-body-scroll";

type SiteHeaderProps = {
  variant?: "overlay" | "solid";
  /** Tighter vertical padding when nested inside the full-viewport hero. */
  compact?: boolean;
  /** Full-width header with 60px horizontal gutter (home hero). */
  heroGutter?: boolean;
  /** Show top utility bar with email, phone, and social links. */
  showUtilityBar?: boolean;
  /** Keep only the logo and Contact CTA in the navbar (e.g. /prive). */
  minimalNav?: boolean;
  /** Keep overlay navbar fixed in place without scroll-pin or scroll-hide transitions. */
  disableScrollBehavior?: boolean;
  /** Render inside a hero container instead of fixed/sticky to the viewport. */
  contained?: boolean;
  /** Optional page-scoped theme override (e.g. prive-dark on /prive). */
  theme?: "default" | "prive-dark";
};

function SocialIcon({ icon }: { icon: SocialLinkIcon }) {
  const className = "size-4";
  switch (icon) {
    case "facebook":
      return <FaFacebook className={className} aria-hidden />;
    case "instagram":
      return <FaInstagram className={className} aria-hidden />;
    case "linkedin":
      return <FaLinkedin className={className} aria-hidden />;
    default:
      return null;
  }
}

type SocialLinkIcon = "facebook" | "instagram" | "linkedin";

const SCROLL_PIN_THRESHOLD = 48;
const SCROLL_HIDE_THRESHOLD = 400;

export function SiteHeader({
  variant = "overlay",
  compact = false,
  heroGutter = false,
  showUtilityBar = true,
  minimalNav = false,
  disableScrollBehavior = false,
  contained = false,
  theme = "default",
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesMegaOpen, setServicesMegaOpen] = useState(false);
  const [industriesMegaOpen, setIndustriesMegaOpen] = useState(false);
  const megaOpen = servicesMegaOpen || industriesMegaOpen;
  const [scrollPinned, setScrollPinned] = useState(false);
  const [scrollHidden, setScrollHidden] = useState(false);
  const [headerBottom, setHeaderBottom] = useState(0);
  const lastScrollYRef = useRef(0);
  const panelId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const mobilePanelRef = useRef<HTMLElement>(null);
  const email = displayContactEmail();
  const phone = displayContactPhone();
  const { accentNavLink, headerCta } = siteConfig;

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useLockBodyScroll(mobileOpen);

  useEffect(() => {
    if (!mobileOpen) return;
    mobilePanelRef.current?.focus();
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMobile();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, closeMobile]);

  const onOverlay = variant === "overlay";

  useEffect(() => {
    if (disableScrollBehavior) {
      setScrollPinned(false);
      setScrollHidden(false);
      return;
    }

    const getScrollY = () =>
      Math.max(
        0,
        window.scrollY ??
          window.pageYOffset ??
          document.documentElement.scrollTop ??
          document.body.scrollTop ??
          0,
      );

    lastScrollYRef.current = getScrollY();

    const onScroll = () => {
      const currentY = getScrollY();
      const pinned = currentY > SCROLL_PIN_THRESHOLD;
      setScrollPinned(pinned);

      if (currentY <= SCROLL_HIDE_THRESHOLD || mobileOpen || megaOpen) {
        setScrollHidden(false);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (delta > 6) {
        setScrollHidden(true);
        lastScrollYRef.current = currentY;
      } else if (delta < -6) {
        setScrollHidden(false);
        lastScrollYRef.current = currentY;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, {
      passive: true,
      capture: true,
    });
    window.addEventListener("touchmove", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("touchmove", onScroll);
    };
  }, [disableScrollBehavior, mobileOpen, megaOpen]);

  const isPriveDark = theme === "prive-dark";
  const onLightBar = !isPriveDark && (!onOverlay || scrollPinned || megaOpen);

  useEffect(() => {
    const updateBottom = () => {
      const rect = headerRef.current?.getBoundingClientRect();
      if (rect) {
        setHeaderBottom(Math.max(0, Math.round(rect.bottom)));
      }
    };
    updateBottom();
    window.addEventListener("resize", updateBottom);
    window.addEventListener("scroll", updateBottom, { passive: true });
    return () => {
      window.removeEventListener("resize", updateBottom);
      window.removeEventListener("scroll", updateBottom);
    };
  }, [megaOpen, scrollPinned]);

  const utilityText = onLightBar ? "text-base-content/75" : "text-white/85";
  const utilityHoverText = onLightBar
    ? "hover:text-base-content"
    : "hover:text-white";
  const navLink = isPriveDark
    ? "type-nav text-[#fffdf7]/90 hover:text-[#fff1b8]"
    : onLightBar
      ? "type-nav text-base-content hover:text-base-content"
      : onOverlay
        ? "type-nav text-white hover:text-white"
        : "type-nav text-white/90 hover:text-white";
  const rowClass = heroGutter
    ? "hero-fold-gutter mx-auto flex w-full max-w-none items-center"
    : "mx-auto flex w-full max-w-7xl items-center";

  /* White sticky bar: navy CTA + white icon tile; dark hero & solid navy header: white CTA + blue icon tile */
  const headerCtaVariant: "surface" | "navy" = onLightBar ? "navy" : "surface";
  const headerCtaTransition =
    "transition-[background-color,color,box-shadow] duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

  const utilityBar = (
    <div
      className={`border-b transition-colors duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        onLightBar
          ? "border-base-200 bg-white text-base-content"
          : "border-white/15"
      } ${onOverlay && scrollPinned ? "hidden" : "hidden sm:block"}`}
    >
      <div
        className={`${rowClass} justify-between gap-4 ${heroGutter ? "" : "px-[var(--hero-gutter-mobile)] sm:px-8 lg:px-12"} ${compact ? "py-2" : "py-2.5"}`}
      >
        <ul className={`type-nav flex flex-wrap items-center gap-5 ${utilityText}`}>
          <li>
            {email ? (
              <a
                href={`mailto:${email}`}
                className={`inline-flex items-center gap-2 ${utilityHoverText}`}
              >
                <HiEnvelope className="size-4 shrink-0" aria-hidden />
                <span>{email}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 opacity-80">
                <HiEnvelope className="size-4 shrink-0" aria-hidden />
                <span>[Owner: email]</span>
              </span>
            )}
          </li>
          <li>
            {phone ? (
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className={`inline-flex items-center gap-2 ${utilityHoverText}`}
              >
                <HiPhone className="size-4 shrink-0" aria-hidden />
                <span>{phone}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 opacity-80">
                <HiPhone className="size-4 shrink-0" aria-hidden />
                <span>[Owner: phone]</span>
              </span>
            )}
          </li>
        </ul>
        <ul className="flex items-center gap-3">
          {siteConfig.social.map((item) =>
            isUsableHref(item.href) ? (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`inline-flex p-1.5 ${utilityText} ${utilityHoverText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                >
                  <SocialIcon icon={item.icon} />
                </a>
              </li>
            ) : (
              <li key={item.label}>
                <span
                  className={`inline-flex cursor-not-allowed p-1.5 opacity-50 ${utilityText}`}
                  title={`[Owner: ${item.label} URL]`}
                  aria-hidden
                >
                  <SocialIcon icon={item.icon} />
                </span>
              </li>
            ),
          )}
        </ul>
      </div>
    </div>
  );

  return (
    <>
      {showUtilityBar && !onOverlay ? utilityBar : null}
      <header
        ref={headerRef}
        style={
          !mobileOpen && !megaOpen
            ? {
                transformOrigin: "top center",
                transform: scrollHidden
                  ? "translate3d(0, -100%, 0) scaleY(0.85)"
                  : "translate3d(0, 0, 0) scaleY(1)",
              }
            : undefined
        }
        className={`site-header shrink-0 transition-[transform,opacity,background-color,box-shadow,border-color] duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none ${
          scrollHidden ? "opacity-0 pointer-events-none" : "opacity-100"
        } ${
          isPriveDark
            ? "site-header--solid sticky top-0 z-[100] border-b border-[#2f220b] bg-[#0c0600]/95 text-[#fffdf7] backdrop-blur-md"
            : contained
              ? "relative z-20 w-full border-b border-transparent bg-transparent text-white"
              : onOverlay
                ? `site-header--overlay ${
                    onLightBar
                      ? `border-b border-base-200 bg-white text-base-content ${
                          scrollPinned || megaOpen
                            ? "shadow-[0_10px_32px_rgba(15,23,42,0.08)]"
                            : ""
                        }`
                      : "border-b border-transparent bg-transparent text-white"
                  }`
                : `site-header--solid sticky top-0 z-[100] ${
                    onLightBar
                      ? `border-b border-base-200 bg-white text-base-content ${
                          scrollPinned || megaOpen
                            ? "shadow-[0_10px_32px_rgba(15,23,42,0.08)]"
                            : ""
                        }`
                      : "border-b border-white/10 bg-agency-navy text-white"
                  }`
        }`}
      >
        {showUtilityBar && onOverlay ? utilityBar : null}

      <div
        className={`${rowClass} gap-4 ${heroGutter ? "" : "px-[var(--hero-gutter-mobile)] sm:px-8 lg:px-12"} ${compact ? "py-3 lg:py-3.5" : "py-5"}`}
      >
        <Link
          href="/"
          className="inline-flex shrink-0 items-center"
        >
          <Image
            src={onLightBar ? "/logos/logo_blue.svg" : "/logos/logo_white.svg"}
            alt={siteConfig.businessName}
            width={150}
            height={38}
            unoptimized
            loading="eager"
            className="h-8 w-auto lg:h-9"
          />
        </Link>

        <nav
          className="site-header__nav ml-auto hidden items-center gap-1 lg:flex xl:gap-3"
          aria-label="Primary"
        >
          {!minimalNav ? (
            <>
              {mainNavLinks.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);
                if (item.href === "/services" && item.showMenuChevron) {
                  return (
                    <ServicesNavDropdown
                      key={item.href}
                      navLinkClass={navLink}
                      onLightBar={onLightBar}
                      topOffset={headerBottom}
                      layout="desktop"
                      heroGutter={heroGutter}
                      onOpenChange={setServicesMegaOpen}
                    />
                  );
                }
                if (item.href === "/industries" && item.showMenuChevron) {
                  return (
                    <IndustriesNavDropdown
                      key={item.href}
                      navLinkClass={navLink}
                      onLightBar={onLightBar}
                      topOffset={headerBottom}
                      layout="desktop"
                      heroGutter={heroGutter}
                      onOpenChange={setIndustriesMegaOpen}
                    />
                  );
                }
                return (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    showChevronDown={item.showMenuChevron}
                    className={`${navLink} px-2 py-2 tracking-wide`}
                    aria-current={active ? "page" : undefined}
                  />
                );
              })}
              <NavLink
                href={accentNavLink.href}
                label={accentNavLink.label}
                className="nav-link-prive type-nav bg-transparent px-2 py-2 tracking-wide shadow-none"
                clipClassName="nav-prive-clip"
                labelClassName="nav-prive-text"
                aria-current={
                  pathname === accentNavLink.href ? "page" : undefined
                }
              />
            </>
          ) : null}
          {minimalNav ? (
            <Link
              href={headerCta.href}
              className={`site-header__cta-pill ml-2 inline-flex min-h-[2.65rem] shrink-0 items-center gap-2 rounded-full px-5 py-2 text-sm font-medium no-underline ${headerCtaTransition} ${
                onLightBar
                  ? "bg-[#140a00] text-[#fffdf7] hover:bg-[#261808]"
                  : "bg-white text-[#140a00] hover:bg-[#fff1b8]"
              }`}
            >
              <span>{headerCta.label}</span>
              <HiArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          ) : (
            <SharpCtaButton
              href={headerCta.href}
              label={headerCta.label}
              variant={headerCtaVariant}
              className={`ml-2 shrink-0 ${headerCtaTransition}`}
            />
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:hidden">
          {minimalNav ? (
            <Link
              href={headerCta.href}
              className={`inline-flex min-h-[2.4rem] shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium ${headerCtaTransition} ${
                onLightBar
                  ? "bg-[#140a00] text-[#fffdf7] hover:bg-[#261808]"
                  : "bg-white text-[#140a00] hover:bg-[#fff1b8]"
              }`}
            >
              <span>{headerCta.label}</span>
              <HiArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          ) : (
            <SharpCtaButton
              href={headerCta.href}
              label={headerCta.label}
              variant={headerCtaVariant}
              size="sm"
              className={headerCtaTransition}
            />
          )}
          {!minimalNav ? (
            <button
              type="button"
              className={`btn btn-ghost rounded-full ${
                onLightBar
                  ? "text-base-content hover:bg-base-200"
                  : "text-white hover:bg-white/10"
              }`}
              aria-expanded={mobileOpen}
              aria-controls={panelId}
              onClick={() => setMobileOpen((value) => !value)}
            >
              <span className="sr-only">
                {mobileOpen ? "Close menu" : "Open menu"}
              </span>
              {mobileOpen ? (
                <HiXMark className="size-6" aria-hidden />
              ) : (
                <HiBars3 className="size-6" aria-hidden />
              )}
            </button>
          ) : null}
        </div>
      </div>

      {!minimalNav ? (
        <MobileNavMenu
          panelId={panelId}
          open={mobileOpen}
          onClose={closeMobile}
          panelRef={mobilePanelRef}
        />
      ) : null}
    </header>
    </>
  );
}