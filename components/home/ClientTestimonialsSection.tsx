"use client";

import Image from "next/image";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi2";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  clientTestimonials,
  clientTestimonialsEyebrow,
  clientTestimonialsIntro,
} from "@/lib/home-sections";

export function ClientTestimonialsSection() {
  const total = clientTestimonials.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isResetting, setIsResetting] = useState(false);
  const [isCursorVisible, setIsCursorVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  const currentPosRef = useRef(total);
  const dragActiveRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragTargetOffsetRef = useRef(0);
  const dragCurrentOffsetRef = useRef(0);
  const dragLastXRef = useRef(0);
  const dragLastTimeRef = useRef(0);
  const dragVelocityRef = useRef(0);
  const dragRafRef = useRef<number | null>(null);

  const cursorTargetRef = useRef({ x: 0, y: 0 });
  const cursorCurrentRef = useRef({ x: 0, y: 0 });
  const cursorRafRef = useRef<number | null>(null);

  const extendedItems = [
    ...clientTestimonials,
    ...clientTestimonials,
    ...clientTestimonials,
  ];
  const baseOffset = total;
  const currentPos = baseOffset + activeIndex;
  currentPosRef.current = currentPos;

  const applyTrackTransform = (offsetPx: number) => {
    if (!trackRef.current) return;
    trackRef.current.style.transform = `translate3d(calc(-${currentPosRef.current} * (var(--slide-w) + var(--slide-gap)) + ${offsetPx}px), 0, 0)`;
  };

  useEffect(() => {
    return () => {
      if (dragRafRef.current !== null) cancelAnimationFrame(dragRafRef.current);
      if (cursorRafRef.current !== null)
        cancelAnimationFrame(cursorRafRef.current);
    };
  }, []);

  if (total === 0) return null;

  const startCursorLoop = () => {
    if (cursorRafRef.current !== null) return;
    const tick = () => {
      const target = cursorTargetRef.current;
      const current = cursorCurrentRef.current;
      const dx = target.x - current.x;
      const dy = target.y - current.y;

      current.x += dx * 0.2;
      current.y += dy * 0.2;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      }

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        cursorRafRef.current = requestAnimationFrame(tick);
      } else {
        current.x = target.x;
        current.y = target.y;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
        }
        cursorRafRef.current = null;
      }
    };
    cursorRafRef.current = requestAnimationFrame(tick);
  };

  const startDragLoop = () => {
    if (dragRafRef.current !== null) return;
    const tick = () => {
      const diff = dragTargetOffsetRef.current - dragCurrentOffsetRef.current;
      dragCurrentOffsetRef.current += diff * 0.24;
      applyTrackTransform(dragCurrentOffsetRef.current);

      if (dragActiveRef.current || Math.abs(diff) > 0.3) {
        dragRafRef.current = requestAnimationFrame(tick);
      } else {
        dragCurrentOffsetRef.current = dragTargetOffsetRef.current;
        applyTrackTransform(dragCurrentOffsetRef.current);
        dragRafRef.current = null;
      }
    };
    dragRafRef.current = requestAnimationFrame(tick);
  };

  const stopDragLoop = () => {
    if (dragRafRef.current !== null) {
      cancelAnimationFrame(dragRafRef.current);
      dragRafRef.current = null;
    }
  };

  const slide = (direction: -1 | 1) => {
    stopDragLoop();
    dragTargetOffsetRef.current = 0;
    dragCurrentOffsetRef.current = 0;
    setIsResetting(false);
    setActiveIndex((prev) => prev + direction);
  };

  const handleTransitionEnd = () => {
    if (activeIndex >= total) {
      setIsResetting(true);
      setActiveIndex(activeIndex - total);
    } else if (activeIndex < 0) {
      setIsResetting(true);
      setActiveIndex(activeIndex + total);
    }
  };

  const snapCursorTo = (x: number, y: number) => {
    if (cursorRafRef.current !== null) {
      cancelAnimationFrame(cursorRafRef.current);
      cursorRafRef.current = null;
    }
    cursorTargetRef.current = { x, y };
    cursorCurrentRef.current = { x, y };
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
  };

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    snapCursorTo(event.clientX, event.clientY);
    setIsCursorVisible(true);
  };

  const handlePointerLeave = () => {
    if (cursorRafRef.current !== null) {
      cancelAnimationFrame(cursorRafRef.current);
      cursorRafRef.current = null;
    }
    setIsCursorVisible(false);
    if (dragActiveRef.current) {
      finishDrag();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    stopDragLoop();
    dragActiveRef.current = true;
    dragStartXRef.current = event.clientX;
    dragLastXRef.current = event.clientX;
    dragLastTimeRef.current = performance.now();
    dragVelocityRef.current = 0;
    dragTargetOffsetRef.current = 0;
    dragCurrentOffsetRef.current = 0;

    setIsResetting(false);
    setIsDragging(true);
    if (trackRef.current) {
      trackRef.current.style.transition = "none";
    }
    event.currentTarget.setPointerCapture?.(event.pointerId);
    startDragLoop();
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      if (!isCursorVisible) {
        snapCursorTo(event.clientX, event.clientY);
        setIsCursorVisible(true);
      } else {
        cursorTargetRef.current = { x: event.clientX, y: event.clientY };
        startCursorLoop();
      }
    }

    if (!dragActiveRef.current) return;

    const now = performance.now();
    const dt = Math.max(now - dragLastTimeRef.current, 1);
    dragVelocityRef.current = (event.clientX - dragLastXRef.current) / dt;
    dragLastXRef.current = event.clientX;
    dragLastTimeRef.current = now;

    dragTargetOffsetRef.current = event.clientX - dragStartXRef.current;
  };

  const finishDrag = () => {
    if (!dragActiveRef.current) return;
    dragActiveRef.current = false;
    stopDragLoop();

    const offset = dragCurrentOffsetRef.current;
    const velocity = dragVelocityRef.current;
    const projected = offset + velocity * 140;

    dragTargetOffsetRef.current = 0;
    dragCurrentOffsetRef.current = 0;
    setIsDragging(false);

    if (trackRef.current) {
      trackRef.current.style.transition =
        "transform 600ms cubic-bezier(0.16, 1, 0.3, 1)";
    }

    if (projected <= -70) {
      setActiveIndex((prev) => prev + 1);
    } else if (projected >= 70) {
      setActiveIndex((prev) => prev - 1);
    } else {
      applyTrackTransform(0);
    }
  };

  return (
    <section
      id="testimonials"
      className="bg-white py-14 md:py-20 overflow-x-clip"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center" data-scroll-intro>
          <SectionEyebrow tone="blue" className="mx-auto">
            {clientTestimonialsEyebrow}
          </SectionEyebrow>

          <h2
            id="testimonials-heading"
            className="mt-5 font-[family-name:var(--font-heading)] text-[clamp(2rem,1.35rem+1.8vw,50px)] leading-[1.08] font-medium tracking-[-0.03em] text-[#05074d]"
          >
            What our{" "}
            <span className="font-serif-display italic">
              clients say
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-[65ch] text-base leading-[1.6] text-base-content/72">
            {clientTestimonialsIntro}
          </p>
        </div>

        {/* Smooth Sliding 3-Column Quote Card Track */}
        <div
          className="mt-12 touch-pan-y select-none overflow-hidden cursor-grab active:cursor-grabbing"
          style={{ ["--slide-gap" as string]: "1.5rem" }}
          data-scroll-stagger
          onDragStart={(event) => event.preventDefault()}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          <div
            ref={trackRef}
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translate3d(calc(-${currentPos} * (var(--slide-w) + var(--slide-gap))), 0, 0)`,
              transition:
                isResetting || isDragging
                  ? "none"
                  : "transform 600ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            className="flex gap-[var(--slide-gap)] [--slide-w:100%] md:[--slide-w:calc((100%-3rem)/3)] will-change-transform"
          >
            {extendedItems.map((item, idx) => {
              const isCenter = idx === currentPos + 1 && Boolean(item.bgImageSrc);

              return (
                <article
                  key={`${item.id}-${idx}`}
                  className={`relative flex min-h-[380px] w-[var(--slide-w)] shrink-0 flex-col justify-between overflow-hidden rounded-2xl p-8 transition-colors duration-500 lg:min-h-[410px] ${
                    isCenter ? "bg-black" : "bg-[#f5f6f8]"
                  }`}
                >
                  {item.bgImageSrc && (
                    <>
                      <Image
                        src={item.bgImageSrc}
                        alt=""
                        fill
                        draggable={false}
                        sizes="(max-width: 768px) 100vw, 400px"
                        aria-hidden
                        className={`object-cover object-center transition-opacity duration-500 ${
                          isCenter ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <div
                        aria-hidden
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/25 transition-opacity duration-500 ${
                          isCenter ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </>
                  )}

                  <div className="relative z-10">
                    <div
                      className={`relative h-14 w-14 overflow-hidden rounded-full ${
                        isCenter ? "bg-white/20" : "bg-[#e5e7eb]"
                      }`}
                    >
                      {item.avatarSrc ? (
                        <Image
                          src={item.avatarSrc}
                          alt={item.author}
                          fill
                          draggable={false}
                          sizes="56px"
                          className="object-cover object-top"
                        />
                      ) : (
                        <span
                          className={`flex h-full w-full items-center justify-center text-sm font-semibold ${
                            isCenter ? "text-white" : "text-[#05074d]"
                          }`}
                        >
                          {item.initials}
                        </span>
                      )}
                    </div>

                    <p
                      className={`mt-8 text-[1.0625rem] leading-[1.65] font-normal transition-colors duration-500 ${
                        isCenter ? "text-white" : "text-[#111827]"
                      }`}
                    >
                      {item.quote}
                    </p>
                  </div>

                  <div className="relative z-10 mt-8">
                    <p
                      className={`text-[1rem] leading-[1.3] font-medium transition-colors duration-500 ${
                        isCenter ? "text-white" : "text-[#111827]"
                      }`}
                    >
                      {item.author}
                    </p>
                    <p
                      className={`mt-1 text-sm leading-[1.4] transition-colors duration-500 ${
                        isCenter ? "text-white/75" : "text-[#6b7280]"
                      }`}
                    >
                      {item.role} · {item.company}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Centered Navigation Buttons (Upstegy style) */}
        <div
          className="mt-10 flex items-center justify-center gap-2"
          role="group"
          aria-label="Testimonials slider controls"
        >
          <button
            type="button"
            onClick={() => slide(-1)}
            aria-label="Previous testimonial"
            className="home-events__nav-btn"
          >
            <HiArrowLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => slide(1)}
            aria-label="Next testimonial"
            className="home-events__nav-btn"
          >
            <HiArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      {/* Custom Black Circle Drag Cursor (desktop hover over cards only) */}
      <div
        ref={cursorRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-50 hidden will-change-transform md:block"
      >
        <div
          className={`flex h-[84px] w-[84px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black text-center text-[10px] leading-[1.2] font-medium tracking-[0.12em] text-white uppercase shadow-lg transition-[opacity,scale] duration-200 ease-out origin-center ${
            isCursorVisible
              ? isDragging
                ? "scale-90 opacity-100"
                : "scale-100 opacity-100"
              : "scale-0 opacity-0"
          }`}
        >
          <span>
            Drag to
            <br />
            View
          </span>
        </div>
      </div>
    </section>
  );
}
