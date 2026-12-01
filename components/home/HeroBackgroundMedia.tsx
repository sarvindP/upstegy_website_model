"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { prefersReducedMotion } from "@/lib/prefers-reduced-motion";

type HeroBackgroundMediaProps = {
  videoSrc: string;
  posterSrc: string;
  alt: string;
};

const objectClass = "object-cover object-[center_35%]";
const emptySubscribe = () => () => {};

export function HeroBackgroundMedia({
  videoSrc,
  posterSrc,
  alt,
}: HeroBackgroundMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);
  const staticPoster = useSyncExternalStore(
    emptySubscribe,
    () => prefersReducedMotion(),
    () => false,
  );

  const attemptPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video || staticPoster || videoError) return;

    video.defaultMuted = true;
    video.muted = true;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "NotAllowedError") {
          const resumeOnTouch = () => {
            void video.play().catch(() => {});
          };
          window.addEventListener("touchstart", resumeOnTouch, {
            once: true,
            passive: true,
          });
          window.addEventListener("pointerdown", resumeOnTouch, {
            once: true,
            passive: true,
          });
        }
      });
    }
  }, [staticPoster, videoError]);

  useEffect(() => {
    attemptPlay();
  }, [attemptPlay]);

  if (staticPoster || videoError) {
    return (
      <Image
        src={posterSrc}
        alt={alt}
        fill
        preload
        className={objectClass}
        sizes="100vw"
      />
    );
  }

  return (
    <div className="absolute inset-0 bg-[#080a1c]">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => {
          if (videoRef.current?.paused) {
            attemptPlay();
          }
        }}
        onError={() => setVideoError(true)}
        className={`absolute inset-0 h-full w-full ${objectClass}`}
        aria-hidden
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
    </div>
  );
}
