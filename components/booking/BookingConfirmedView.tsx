"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  HiArrowUpRight,
  HiCalendarDays,
  HiCheck,
  HiClock,
  HiGlobeAlt,
  HiVideoCamera,
} from "react-icons/hi2";

export type ConfirmedBookingPayload = {
  booking: {
    id: string;
    dateKey: string;
    startUtc: string;
    endUtc: string;
    durationMinutes: number;
    visitorTimeZone: string;
    businessTimeZone: string;
    format: string;
    name: string;
    company: string;
    email: string;
  };
  deduplicated: boolean;
  emailSent: boolean;
  formatted: {
    dateLabel: string;
    visitorTimeRange: string;
    businessTimeRange: string;
  };
};

export const LAST_BOOKING_STORAGE_KEY = "upstegy_last_booking";
const REDIRECT_SECONDS = 10;

let cachedRawBooking: string | null = null;
let cachedParsedBooking: ConfirmedBookingPayload | null = null;

function subscribeNoop() {
  return () => {};
}

function getBookingSnapshot(): ConfirmedBookingPayload | null {
  try {
    const raw = window.sessionStorage.getItem(LAST_BOOKING_STORAGE_KEY);
    if (raw === cachedRawBooking) {
      return cachedParsedBooking;
    }
    cachedRawBooking = raw;
    if (!raw) {
      cachedParsedBooking = null;
      return null;
    }
    const parsed = JSON.parse(raw) as ConfirmedBookingPayload;
    cachedParsedBooking = parsed?.booking?.id ? parsed : null;
    return cachedParsedBooking;
  } catch {
    return null;
  }
}

function getBookingServerSnapshot(): ConfirmedBookingPayload | null {
  return null;
}

export function BookingConfirmedView() {
  const router = useRouter();
  const confirmed = useSyncExternalStore(
    subscribeNoop,
    getBookingSnapshot,
    getBookingServerSnapshot,
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(REDIRECT_SECONDS);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (secondsLeft === 0) {
      router.push("/");
    }
  }, [secondsLeft, router]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto w-full max-w-lg rounded-3xl border border-base-200 bg-white p-8 text-center shadow-[0_24px_60px_rgba(5,7,77,0.08)] md:p-10"
    >
      <div className="relative mx-auto inline-flex size-16 items-center justify-center rounded-2xl border border-[#263eff]/15 bg-[#eef2ff] text-[#263eff]">
        <HiCalendarDays className="size-8" aria-hidden />
        <span className="absolute -right-1.5 -bottom-1.5 inline-flex size-7 items-center justify-center rounded-full border-2 border-white bg-[#05074d] text-white shadow-sm">
          <HiCheck className="size-4" aria-hidden />
        </span>
      </div>

      <h1
        id="booking-confirmed-heading"
        className="mt-6 text-[1.625rem] leading-[1.15] font-medium tracking-[-0.025em] text-[#05074d] md:text-[1.875rem]"
      >
        Your strategy call is{" "}
        <span className="font-serif-display italic">booked</span>
      </h1>

      {confirmed ? (
        <>
          <p className="mx-auto mt-2.5 max-w-sm text-sm leading-[1.6] text-base-content/75">
            Saved for{" "}
            <strong className="font-medium text-[#05074d]">
              {confirmed.booking.name}
            </strong>{" "}
            ({confirmed.booking.company}). Reference:{" "}
            <strong className="font-medium text-[#05074d]">
              {confirmed.booking.id}
            </strong>
            .
          </p>

          <dl className="mt-6 grid gap-4 rounded-2xl bg-[#f4f4f4] p-5 text-left text-sm sm:grid-cols-2">
            <div>
              <dt className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-base-content/55 uppercase">
                <HiCalendarDays className="size-3.5 text-[#263eff]" aria-hidden />
                <span>Date</span>
              </dt>
              <dd className="mt-1 font-medium text-[#05074d]">
                {confirmed.formatted.dateLabel}
              </dd>
            </div>
            <div>
              <dt className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-base-content/55 uppercase">
                <HiClock className="size-3.5 text-[#ea580c]" aria-hidden />
                <span>Time</span>
              </dt>
              <dd className="mt-1 font-medium text-[#05074d]">
                {confirmed.formatted.visitorTimeRange}
              </dd>
            </div>
            <div>
              <dt className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-base-content/55 uppercase">
                <HiGlobeAlt className="size-3.5 text-[#059669]" aria-hidden />
                <span>Time zone</span>
              </dt>
              <dd className="mt-1 text-base-content/85">
                {confirmed.booking.visitorTimeZone}
                {confirmed.booking.visitorTimeZone !==
                confirmed.booking.businessTimeZone
                  ? ` (${confirmed.formatted.businessTimeRange} ${confirmed.booking.businessTimeZone})`
                  : ""}
              </dd>
            </div>
            <div>
              <dt className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-base-content/55 uppercase">
                <HiVideoCamera className="size-3.5 text-[#6d28d9]" aria-hidden />
                <span>Duration &amp; format</span>
              </dt>
              <dd className="mt-1 text-base-content/85">
                {confirmed.booking.durationMinutes} min ·{" "}
                {confirmed.booking.format}
              </dd>
            </div>
          </dl>

          {!confirmed.emailSent ? (
            <p className="mt-4 text-xs leading-[1.6] text-base-content/70">
              Automated confirmation emails are not enabled yet. A member of our
              team will follow up directly at{" "}
              <span className="font-medium text-[#05074d]">
                {confirmed.booking.email}
              </span>{" "}
              with your joining details.
            </p>
          ) : null}
        </>
      ) : (
        <p className="mx-auto mt-3 max-w-sm text-sm leading-[1.65] text-base-content/75">
          Your strategy call request has been recorded. A member of the Upstegy
          team will follow up with your joining details.
        </p>
      )}

      <div className="mt-6">
        <Link href="/" className="btn btn-sharp btn-sharp--navy w-full">
          <span className="btn-sharp__label">Go to home page</span>
          <span className="btn-sharp__icon" aria-hidden>
            <span className="btn-sharp__icon-stage">
              <span className="btn-sharp__arrow btn-sharp__arrow--exit">
                <HiArrowUpRight className="size-[1.125rem]" aria-hidden />
              </span>
              <span className="btn-sharp__arrow btn-sharp__arrow--enter">
                <HiArrowUpRight className="size-[1.125rem]" aria-hidden />
              </span>
            </span>
          </span>
        </Link>
      </div>

      <p className="mt-4 text-xs text-base-content/60">
        Redirecting to home page in{" "}
        <span className="font-semibold text-[#263eff] tabular-nums">
          {secondsLeft}s
        </span>
      </p>
    </div>
  );
}
