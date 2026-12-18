"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { HiChevronDown, HiXMark } from "react-icons/hi2";
import { NavLink } from "@/components/NavLink";
import { BrandStar } from "@/components/ui/BrandStar";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/prefers-reduced-motion";
import {
  displayContactEmail,
  displayContactPhone,
  isUsableHref,
} from "@/lib/contact-display";
import { industriesMenuItems } from "@/lib/industries-menu";
import { siteConfig } from "@/lib/site-config";
import type { Route } from "next";

const DESKTOP_CLOSE_DELAY_MS = 160;
const emptySubscribe = () => () => {};

type IndustriesNavDropdownProps = {
  navLinkClass: string;
  onLightBar: boolean;
  onNavigate?: () => void;
  onOpenChange?: (open: boolean) => void;
  topOffset?: number;
  layout?: "desktop" | "mobile" | "mobile-menu";
  /** Match header horizontal gutter on the home hero. */
  heroGutter?: boolean;
};

function MegaSocialIcon({ icon }: { icon: "facebook" | "instagram" | "linkedin" }) {
  switch (icon) {
    case "facebook":
      return <FaFacebook className="size-4" aria-hidden />;
    case "instagram":
      return <FaInstagram className="size-4" aria-hidden />;
    case "linkedin":
      return <FaLinkedin className="size-4" aria-hidden />;
  }
}

export function IndustriesNavDropdown({
  navLinkClass,
  onLightBar,
  onNavigate,
  onOpenChange,
  topOffset = 0,
  layout = "desktop",
}: IndustriesNavDropdownProps) {
  const pathname = usePathname();
  const industriesActive =
    pathname === "/industries" || pathname.startsWith("/industries/");
  const [open, setOpen] = useState(false);
  const [rendered, setRendered] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const panelId = useId();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const megaRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const isClosingRef = useRef(false);

  const email = displayContactEmail();
  const phone = displayContactPhone();

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const closeDesktopMenu = useCallback(() => {
    clearCloseTimer();
    isClosingRef.current = true;
    setOpen(false);
    if (prefersReducedMotion()) {
      isClosingRef.current = false;
      setRendered(false);
    }
  }, [clearCloseTimer]);

  const scheduleDesktopClose = useCallback(() => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => {
      isClosingRef.current = true;
      setOpen(false);
      if (prefersReducedMotion()) {
        isClosingRef.current = false;
        setRendered(false);
      }
    }, DESKTOP_CLOSE_DELAY_MS);
  }, [clearCloseTimer]);

  const openDesktopMenu = useCallback(() => {
    clearCloseTimer();
    isClosingRef.current = false;
    setRendered(true);
    setOpen(true);
  }, [clearCloseTimer]);

  const handleDesktopPointerLeave = useCallback(
    (event: MouseEvent) => {
      const related = event.relatedTarget;
      if (
        related instanceof Node &&
        (rootRef.current?.contains(related) ||
          megaRef.current?.contains(related))
      ) {
        return;
      }
      scheduleDesktopClose();
    },
    [scheduleDesktopClose],
  );

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDesktopMenu();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (
        target &&
        !megaRef.current?.contains(target) &&
        !rootRef.current?.contains(target)
      ) {
        closeDesktopMenu();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, closeDesktopMenu]);

  useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!rendered || layout !== "desktop" || !mounted) return;
    if (prefersReducedMotion()) return;

    const container = megaRef.current;
    if (!container) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const backdrop = container.querySelector<HTMLElement>(".services-nav-mega__backdrop");
      const mediaLayer = container.querySelector<HTMLElement>(".services-nav-mega__media");
      const mediaImg = container.querySelector<HTMLElement>(".services-nav-mega__media img");
      const navLayer = container.querySelector<HTMLElement>(".services-nav-mega__nav");
      const navLinks = container.querySelectorAll<HTMLElement>(".services-nav-mega__menu li");
      const helpLayer = container.querySelector<HTMLElement>(".services-nav-mega__help");
      const helpBody = container.querySelector<HTMLElement>(".services-nav-mega__help-body");

      const tl = gsap.timeline({
        paused: true,
        defaults: { overwrite: "auto" },
        onReverseComplete: () => {
          isClosingRef.current = false;
          setRendered(false);
        },
      });

      if (backdrop) {
        gsap.set(backdrop, { autoAlpha: 0 });
        tl.to(
          backdrop,
          {
            autoAlpha: 1,
            duration: 0.42,
            ease: "power2.out",
          },
          0,
        );
      }

      if (mediaLayer) {
        gsap.set(mediaLayer, { clipPath: "inset(0% 0% 100% 0%)" });
        tl.to(
          mediaLayer,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.48,
            ease: "power2.inOut",
          },
          0,
        );
      }

      if (mediaImg) {
        gsap.set(mediaImg, { scale: 1.07 });
        tl.to(
          mediaImg,
          {
            scale: 1,
            duration: 0.65,
            ease: "power2.out",
          },
          0,
        );
      }

      if (navLayer) {
        gsap.set(navLayer, { clipPath: "inset(0% 0% 100% 0%)" });
        tl.to(
          navLayer,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.44,
            ease: "power2.out",
          },
          0.22,
        );
      }

      if (navLinks.length) {
        gsap.set(navLinks, { autoAlpha: 0, y: 12 });
        tl.to(
          navLinks,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.34,
            stagger: 0.035,
            ease: "power2.out",
          },
          0.32,
        );
      }

      if (helpLayer) {
        gsap.set(helpLayer, { clipPath: "inset(0% 0% 100% 0%)" });
        tl.to(
          helpLayer,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.44,
            ease: "power2.out",
          },
          0.42,
        );
      }

      if (helpBody) {
        gsap.set(helpBody, { autoAlpha: 0, y: 14 });
        tl.to(
          helpBody,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.38,
            ease: "power2.out",
          },
          0.54,
        );
      }

      tlRef.current = tl;
      tl.play(0);
    }, container);

    return () => {
      tlRef.current = null;
      ctx.revert();
    };
  }, [rendered, layout, mounted]);

  useEffect(() => {
    if (!rendered || layout !== "desktop") return;
    const tl = tlRef.current;
    if (!tl) return;

    if (open) {
      tl.timeScale(1).play();
    } else {
      tl.timeScale(1.15).reverse();
    }
  }, [open, rendered, layout]);

  if (layout === "mobile-menu") {
    return (
      <div className="site-header-mobile-menu__services">
        <button
          type="button"
          className={`site-header-mobile-menu__link w-full ${industriesActive ? "!text-[#fdba74] font-medium" : ""}`}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          <span>Industries</span>
          <HiChevronDown
            className={`size-5 shrink-0 transition-transform duration-300 ease-out ${
              open ? "rotate-180" : ""
            }`}
            aria-hidden
          />
        </button>
        <div
          id={panelId}
          className={`site-header-mobile-menu__services-panel grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
          aria-hidden={!open}
        >
          <div className="min-h-0 overflow-hidden">
            <ul className="site-header-mobile-menu__service-list" role="menu">
              {industriesMenuItems.map((item) => (
                <li key={item.id} role="none">
                  <Link
                    href={item.href}
                    role="menuitem"
                    className="site-header-mobile-menu__service-item"
                    onClick={onNavigate}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (layout === "mobile") {
    return (
      <div
        className={`border-b last:border-b-0 ${
          onLightBar ? "border-base-200" : "border-white/10"
        }`}
      >
        <button
          type="button"
          className={`${navLinkClass} flex w-full items-center justify-between py-3 text-left`}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          <span>Industries</span>
          <HiChevronDown
            className={`size-3.5 shrink-0 transition-transform duration-300 ease-out ${
              open ? "rotate-180" : ""
            }`}
            aria-hidden
          />
        </button>
        <div
          id={panelId}
          className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
          aria-hidden={!open}
        >
          <ul className="space-y-1 overflow-hidden pb-3 pl-2" role="menu">
            {industriesMenuItems.map((item) => (
              <li key={item.id} role="none">
                <Link
                  href={item.href}
                  role="menuitem"
                  className="block py-2"
                  onClick={onNavigate}
                >
                  <span className="type-nav block font-medium">{item.label}</span>
                  <span className="mt-0.5 block text-xs opacity-70">
                    {item.summary}
                  </span>
                </Link>
              </li>
            ))}
            <li className="pt-2" role="none">
              <Link
                href="/industries"
                className="type-nav text-sm font-medium text-agency-gold"
                onClick={onNavigate}
              >
                View all industries →
              </Link>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  const megaPanel = (
    <div
      ref={megaRef}
      style={{ "--mega-top": `${topOffset}px` } as CSSProperties}
      className={`services-nav-mega industries-nav-mega ${!open ? "pointer-events-none" : ""}`}
      onMouseEnter={() => {
        clearCloseTimer();
        isClosingRef.current = false;
        setOpen(true);
      }}
      onMouseLeave={handleDesktopPointerLeave}
    >
      <div
        className="services-nav-mega__backdrop"
        aria-hidden
        onMouseEnter={scheduleDesktopClose}
        onClick={closeDesktopMenu}
      />
      <div className="services-nav-mega__panel">
        <div className="services-nav-mega__grid">
          {/* Column 1: Editorial Industry Photography */}
          <div className="services-nav-mega__media">
            <Image
              src="/images/IMG_4247.jpg"
              alt="Upstegy industry advisory across India and the GCC"
              fill
              sizes="(min-width: 1024px) 34vw, 100vw"
              className="object-cover object-top"
            />
            <div className="services-nav-mega__media-scrim" aria-hidden />
            <div className="services-nav-mega__brand-badge" aria-hidden>
              <BrandStar size={22} className="brightness-0 invert" />
            </div>
          </div>

          {/* Column 2: Orange Navigation Stack */}
          <div className="services-nav-mega__nav">
            <ul
              id={panelId}
              role="menu"
              className="services-nav-mega__menu"
              style={{ gap: "0.45rem" }}
            >
              {industriesMenuItems.map((item) => (
                <li key={item.id} role="none">
                  <Link
                    href={item.href as Route}
                    role="menuitem"
                    onClick={closeDesktopMenu}
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <SharpCtaButton
              href="/industries"
              label="View All Industries"
              variant="navy"
              className="w-full"
              onClick={closeDesktopMenu}
            />
          </div>

          {/* Column 3: White Help & Contact Panel */}
          <div className="services-nav-mega__help">
            <button
              type="button"
              className="services-nav-mega__close"
              onClick={closeDesktopMenu}
              aria-label="Close industries menu"
            >
              <HiXMark className="size-4" aria-hidden />
            </button>
            <div className="services-nav-mega__help-body">
              <p className="services-nav-mega__help-heading">
                How can we{" "}
                <span className="font-serif-display italic text-[#ea580c]">
                  help?
                </span>
              </p>

              <div className="services-nav-mega__help-actions">
                <SharpCtaButton
                  href="/contact"
                  label="Book a Strategy Call"
                  variant="accent"
                  accentColor="#EA580C"
                  className="w-full"
                  onClick={closeDesktopMenu}
                />
                <SharpCtaButton
                  href="/contact"
                  label="Contact Us"
                  variant="navy"
                  className="w-full"
                  onClick={closeDesktopMenu}
                />
              </div>

              <div className="services-nav-mega__contact">
                {phone ? (
                  <p>
                    Give Us a Call{" "}
                    <a
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      onClick={closeDesktopMenu}
                    >
                      {phone}
                    </a>
                  </p>
                ) : null}
                {email ? (
                  <p>
                    <a href={`mailto:${email}`} onClick={closeDesktopMenu}>
                      {email}
                    </a>
                  </p>
                ) : null}
              </div>

              <ul className="services-nav-mega__social">
                {siteConfig.social.map((item) =>
                  isUsableHref(item.href) ? (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        onClick={closeDesktopMenu}
                      >
                        <MegaSocialIcon icon={item.icon} />
                      </a>
                    </li>
                  ) : null,
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div
        ref={rootRef}
        className="services-nav-dropdown relative"
        onMouseEnter={openDesktopMenu}
        onMouseLeave={handleDesktopPointerLeave}
        onFocusCapture={openDesktopMenu}
        onBlurCapture={(event) => {
          const related = event.relatedTarget;
          if (!(related instanceof Node) || !event.currentTarget.contains(related)) {
            scheduleDesktopClose();
          }
        }}
      >
        <div className="inline-flex cursor-pointer items-center">
          <NavLink
            href="/industries"
            label="Industries"
            className={`${navLinkClass} cursor-pointer px-2 py-2 tracking-wide`}
            aria-current={industriesActive ? "page" : undefined}
            aria-haspopup="menu"
            aria-controls={panelId}
            aria-expanded={open}
            onClick={closeDesktopMenu}
          />
          <Link
            href="/industries"
            tabIndex={-1}
            aria-hidden
            onClick={closeDesktopMenu}
            className="inline-flex cursor-pointer items-center"
          >
            <HiChevronDown
              className={`services-nav-dropdown__chevron size-3.5 shrink-0 opacity-80 ${
                open ? "rotate-180" : ""
              }`}
              aria-hidden
            />
          </Link>
        </div>
      </div>
      {mounted && rendered ? createPortal(megaPanel, document.body) : null}
    </>
  );
}
