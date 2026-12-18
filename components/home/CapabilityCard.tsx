"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";

type CapabilityCardProps = {
  label: string;
  description?: string;
  href?: string;
  bgImage?: string;
  icon: ReactNode;
  showAccentBorder?: boolean;
  hoverVariant?: "image" | "fill";
  cardBgClass?: string;
};

export function CapabilityCard({
  label,
  description,
  href,
  bgImage,
  icon,
  showAccentBorder = true,
  hoverVariant = "image",
  cardBgClass = "bg-[#ececec]",
}: CapabilityCardProps) {
  const [loadBg, setLoadBg] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const useImageHover = hoverVariant === "image" && Boolean(bgImage);

  const cardClassName = `home-capability-card group relative flex ${
    description
      ? "h-full min-h-[14.5rem] flex-col justify-between gap-5 p-6"
      : "min-h-24 items-center justify-between gap-4 py-4 pr-4 pl-5"
  } cursor-pointer overflow-hidden rounded-xl ${cardBgClass} outline-none ${
    showAccentBorder ? "border-l-[3px] border-[#0507ea]" : ""
  }`;

  const innerContent = (
    <>
      {useImageHover && bgImage ? (
        <div className="home-capability-card__media" aria-hidden>
          {loadBg ? (
            <Image
              src={bgImage}
              alt=""
              fill
              sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="home-capability-card__image object-cover"
            />
          ) : null}
          <div className="home-capability-card__scrim" />
        </div>
      ) : (
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 z-[1] bg-[#05074d] transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isActive
              ? "translate-y-0"
              : "translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0"
          }`}
        />
      )}

      {description ? (
        <>
          <div className="relative z-[2] flex items-start justify-between gap-4">
            <h3
              className={`text-[1.08rem] leading-snug font-medium tracking-[-0.015em] transition-colors duration-300 ease-out group-hover:text-white group-focus-visible:text-white ${
                isActive ? "text-white" : "text-base-content"
              }`}
            >
              {label}
            </h3>
            <span
              className={`relative z-[2] grid size-10 shrink-0 place-items-center rounded-full transition-[color,background-color] duration-300 ease-out group-hover:bg-white group-hover:text-agency-navy group-focus-visible:bg-white group-focus-visible:text-agency-navy ${
                isActive
                  ? "bg-white text-agency-navy"
                  : "bg-agency-navy text-white"
              }`}
            >
              {icon}
            </span>
          </div>
          <p
            className={`relative z-[2] text-sm leading-relaxed transition-colors duration-300 ease-out group-hover:text-white/88 group-focus-visible:text-white/88 ${
              isActive ? "text-white/88" : "text-base-content/72"
            }`}
          >
            {description}
          </p>
        </>
      ) : (
        <>
          <span
            className={`relative z-[2] text-[0.98rem] transition-colors duration-300 ease-out group-hover:text-white group-focus-visible:text-white ${
              isActive ? "text-white" : "text-base-content"
            }`}
          >
            {label}
          </span>
          <span
            className={`relative z-[2] grid size-10 shrink-0 place-items-center rounded-full transition-[color,background-color] duration-300 ease-out group-hover:bg-white group-hover:text-agency-navy group-focus-visible:bg-white group-focus-visible:text-agency-navy ${
              isActive
                ? "bg-white text-agency-navy"
                : "bg-agency-navy text-white"
            }`}
          >
            {icon}
          </span>
        </>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        data-active={isActive ? "true" : undefined}
        className={`${cardClassName} no-underline`}
        onMouseEnter={() => {
          if (useImageHover) setLoadBg(true);
        }}
        onMouseLeave={() => setIsActive(false)}
        onFocusCapture={() => {
          if (useImageHover) setLoadBg(true);
        }}
        onTouchStart={() => {
          if (useImageHover) setLoadBg(true);
        }}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <div
      tabIndex={0}
      data-active={isActive ? "true" : undefined}
      className={cardClassName}
      onMouseEnter={() => {
        if (useImageHover) setLoadBg(true);
      }}
      onMouseLeave={() => setIsActive(false)}
      onFocusCapture={() => {
        if (useImageHover) setLoadBg(true);
      }}
      onTouchStart={() => {
        if (useImageHover) setLoadBg(true);
      }}
      onClick={() => {
        if (useImageHover) setLoadBg(true);
        if (
          typeof window !== "undefined" &&
          window.matchMedia("(hover: none)").matches
        ) {
          setIsActive((prev) => !prev);
        }
      }}
    >
      {innerContent}
    </div>
  );
}
