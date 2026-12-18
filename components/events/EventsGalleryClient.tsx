"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  HiArrowLeft,
  HiArrowRight,
  HiOutlineCalendarDays,
  HiOutlineMapPin,
  HiOutlinePhoto,
  HiOutlinePlayCircle,
  HiXMark,
} from "react-icons/hi2";

export type GalleryCategory =
  | "All"
  | "Workshops"
  | "Summits & Keynotes"
  | "Client Galas"
  | "Videos";

export type GalleryPhotoItem = {
  id: string;
  src: string;
  title: string;
  event: string;
  location: string;
  date: string;
  category: Exclude<GalleryCategory, "All" | "Videos">;
};

export type GalleryVideoItem = {
  id: string;
  src: string;
  poster?: string;
  title: string;
  event: string;
  location: string;
  date: string;
};

const filterTabs: readonly GalleryCategory[] = [
  "All",
  "Workshops",
  "Summits & Keynotes",
  "Client Galas",
  "Videos",
];

type EventsGalleryClientProps = {
  photos: readonly GalleryPhotoItem[];
  videos: readonly GalleryVideoItem[];
};

export function EventsGalleryClient({
  photos,
  videos,
}: EventsGalleryClientProps) {
  const [activeTab, setActiveTab] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeTab === "Videos") return [];
    if (activeTab === "All") return photos;
    return photos.filter((item) => item.category === activeTab);
  }, [activeTab, photos]);

  const showVideos = activeTab === "All" || activeTab === "Videos";

  const activePhoto =
    lightboxIndex !== null ? (filteredPhotos[lightboxIndex] ?? null) : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <div id="gallery" className="scroll-mt-24">
      <div className="flex flex-wrap items-center gap-2">
        {filterTabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setActiveTab(tab);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors ${
                isActive
                  ? "bg-[#05074d] text-white"
                  : "bg-[#f4f4f4] text-[#05074d] hover:bg-[#e5e7eb]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {filteredPhotos.length > 0 ? (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-[#f4f4f4] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95"
                />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.06em] text-[#05074d] uppercase backdrop-blur-xs">
                  <HiOutlinePhoto className="size-3.5 text-[#263eff]" aria-hidden />
                  {photo.category}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-base leading-snug font-medium tracking-[-0.015em]">
                    {photo.title}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/80">
                    <span className="inline-flex items-center gap-1">
                      <HiOutlineMapPin className="size-3.5 shrink-0" aria-hidden />
                      {photo.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <HiOutlineCalendarDays
                        className="size-3.5 shrink-0"
                        aria-hidden
                      />
                      {photo.date}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : null}

      {showVideos && videos.length > 0 ? (
        <div className={filteredPhotos.length > 0 ? "mt-14" : "mt-10"}>
          <div className="mb-6 flex items-center gap-2">
            <HiOutlinePlayCircle
              className="size-5 text-[#263eff]"
              aria-hidden
            />
            <h3 className="text-lg font-medium tracking-[-0.02em] text-[#05074d]">
              Event Highlights &amp; Video Reels
            </h3>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <article
                key={video.id}
                className="flex flex-col overflow-hidden rounded-2xl bg-[#f4f4f4]"
              >
                <div className="relative aspect-video w-full bg-black">
                  <video
                    src={video.src}
                    poster={video.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.08em] text-[#6b7280] uppercase">
                      {video.event}
                    </p>
                    <h4 className="mt-1.5 text-base leading-snug font-medium text-[#05074d]">
                      {video.title}
                    </h4>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-base-content/65">
                    <span className="inline-flex items-center gap-1">
                      <HiOutlineMapPin className="size-3.5 shrink-0" aria-hidden />
                      {video.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <HiOutlineCalendarDays
                        className="size-3.5 shrink-0"
                        aria-hidden
                      />
                      {video.date}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {activePhoto ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xs sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white text-[#05074d] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-base-200 px-5 py-4">
              <div>
                <p className="text-[11px] font-medium tracking-[0.08em] text-[#6b7280] uppercase">
                  {activePhoto.event}
                </p>
                <h3 className="mt-0.5 text-base font-medium text-[#05074d]">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image preview"
                className="inline-flex size-9 items-center justify-center rounded-full bg-[#f4f4f4] text-[#05074d] transition-colors hover:bg-[#e5e7eb]"
              >
                <HiXMark className="size-5" aria-hidden />
              </button>
            </div>

            <div className="flex items-center justify-center bg-white px-5 py-4">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                width={1600}
                height={1000}
                sizes="90vw"
                className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain"
                priority
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-base-200 px-5 py-3.5 text-xs text-base-content/70">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <HiOutlineMapPin className="size-3.5" aria-hidden />
                  {activePhoto.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HiOutlineCalendarDays className="size-3.5" aria-hidden />
                  {activePhoto.date}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="inline-flex size-8 items-center justify-center rounded-full bg-[#f4f4f4] text-[#05074d] transition-colors hover:bg-[#e5e7eb]"
                >
                  <HiArrowLeft className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="inline-flex size-8 items-center justify-center rounded-full bg-[#f4f4f4] text-[#05074d] transition-colors hover:bg-[#e5e7eb]"
                >
                  <HiArrowRight className="size-4" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
