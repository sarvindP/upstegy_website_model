"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

type CapabilityCardProps = {
  label: string;
  bgImage?: string;
  icon: ReactNode;
  showAccentBorder?: boolean;
  hoverVariant?: "image" | "fill";
};

export function CapabilityCard({
  label,
  bgImage,
  icon,
  showAccentBorder = true,
  hoverVariant = "image",
}: CapabilityCardProps) {
  const [loadBg, setLoadBg] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const useImageHover = hoverVariant === "image" && Boolean(bgImage);

  return (
    <div
      tabIndex={0}
      data-active={isActive ? "true" : undefined}
      className={`home-capability-card group relative flex min-h-24 cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-xl bg-[#ececec] py-4 pr-4 pl-5 outline-none ${
        showAccentBorder ? "border-l-[3px] border-[#0507ea]" : ""
      }`}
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
    </div>
  );
}
