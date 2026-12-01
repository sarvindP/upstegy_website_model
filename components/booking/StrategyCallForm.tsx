"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  HiArrowLeft,
  HiArrowUpRight,
  HiCalendarDays,
  HiChevronLeft,
  HiChevronRight,
  HiClock,
  HiExclamationCircle,
  HiGlobeAlt,
  HiMapPin,
  HiPhone,
  HiUser,
  HiVideoCamera,
} from "react-icons/hi2";
import {
  LAST_BOOKING_STORAGE_KEY,
  type ConfirmedBookingPayload,
} from "@/components/booking/BookingConfirmedView";
import { bookingConfig, bookingTimeZones } from "@/lib/booking-config";
import type {
  AvailableSlot,
  MonthDayAvailability,
} from "@/lib/booking-store";

type BookingStep = 1 | 2 | 3 | 4;

type BookingDetails = {
  format: string;
  name: string;
  company: string;
  website: string;
  email: string;
  phone: string;
  sector: string;
  location: string;
  topic: string;
  consent: boolean;
};

type FieldErrors = Partial<
  Record<
    | "name"
    | "company"
    | "email"
    | "phone"
    | "sector"
    | "location"
    | "consent",
    string
  >
>;

type AvailabilityResponse = {
  businessTimeZone: string;
  visitorTimeZone: string;
  callDurationMinutes: number;
  bufferMinutes: number;
  minAdvanceNoticeMinutes: number;
  maxBookingHorizonDays: number;
  todayKey: string;
  maxDateKey: string;
  month: string;
  days: MonthDayAvailability[];
  selectedDate?: {
    dateKey: string;
    status: string;
    slots: AvailableSlot[];
  };
};

const STEPS: ReadonlyArray<{ step: BookingStep; label: string }> = [
  { step: 1, label: "Choose a date" },
  { step: 2, label: "Choose a time" },
  { step: 3, label: "Your details" },
  { step: 4, label: "Confirm" },
];

const WEEKDAYS_MON_FIRST = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

function addMonths(monthKey: string, delta: number): string {
  const [y, m] = monthKey.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

function formatMonthHeading(monthKey: string): string {
  if (!monthKey) return "Available dates";
  const [y, m] = monthKey.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1, 15));
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

function getMondayFirstOffset(monthKey: string): number {
  if (!monthKey) return 0;
  const [y, m] = monthKey.split("-").map(Number);
  const day = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  return (day + 6) % 7;
}

function formatDateHeading(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

function createAttemptKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function StrategyCallForm() {
  const router = useRouter();
  const [step, setStep] = useState<BookingStep>(1);
  const [stepAnnouncement, setStepAnnouncement] = useState<string>("");
  const stepHeadingRef = useRef<HTMLHeadingElement | null>(null);

  const [monthKey, setMonthKey] = useState<string>("");
  const [timeZone, setTimeZone] = useState<string>(bookingConfig.businessTimeZone);
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);

  const [monthDays, setMonthDays] = useState<MonthDayAvailability[]>([]);
  const [todayKey, setTodayKey] = useState<string>("");
  const [maxDateKey, setMaxDateKey] = useState<string>("");
  const [slots, setSlots] = useState<AvailableSlot[]>([]);
  const [loadingMonth, setLoadingMonth] = useState<boolean>(true);
  const [loadingSlots, setLoadingSlots] = useState<boolean>(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [details, setDetails] = useState<BookingDetails>({
    format: bookingConfig.meetingFormats[0],
    name: "",
    company: "",
    website: "",
    email: "",
    phone: "",
    sector: "",
    location: "",
    topic: "",
    consent: false,
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [idempotencyKey, setIdempotencyKey] = useState<string>("");

  const fetchAvailability = useCallback(
    async (
      targetMonth: string,
      targetDate: string | null,
      targetTz: string,
      signal?: AbortSignal,
    ): Promise<AvailabilityResponse> => {
      const params = new URLSearchParams({
        tz: targetTz,
      });
      if (targetMonth) {
        params.set("month", targetMonth);
      }
      if (targetDate) {
        params.set("date", targetDate);
      }

      const res = await fetch(`/api/bookings/availability?${params.toString()}`, {
        cache: "no-store",
        signal,
      });

      if (!res.ok) {
        throw new Error("Could not load availability.");
      }

      return (await res.json()) as AvailabilityResponse;
    },
    [],
  );

  const applyAvailability = useCallback(
    (data: AvailabilityResponse, targetDate: string | null) => {
      setMonthKey((prev) => prev || data.month);
      setMonthDays(data.days);
      setTodayKey(data.todayKey);
      setMaxDateKey(data.maxDateKey);
      setFetchError(null);

      if (data.selectedDate && data.selectedDate.dateKey === targetDate) {
        setSlots(data.selectedDate.slots);
      } else if (!targetDate) {
        setSlots([]);
      }
    },
    [],
  );

  const refreshAvailability = useCallback(
    async (targetMonth: string, targetDate: string | null, targetTz: string) => {
      if (targetDate) {
        setLoadingSlots(true);
      } else {
        setLoadingMonth(true);
      }
      setFetchError(null);

      try {
        const data = await fetchAvailability(targetMonth, targetDate, targetTz);
        applyAvailability(data, targetDate);
      } catch {
        setFetchError(
          "Unable to load live availability right now. Please try again or use the enquiry form.",
        );
      } finally {
        setLoadingMonth(false);
        setLoadingSlots(false);
      }
    },
    [applyAvailability, fetchAvailability],
  );

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetchAvailability(monthKey, selectedDateKey, timeZone, controller.signal)
      .then((data) => {
        if (!active) return;
        applyAvailability(data, selectedDateKey);
      })
      .catch((err: unknown) => {
        if (!active) return;
        if (err instanceof DOMException && err.name === "AbortError") return;
        setFetchError(
          "Unable to load live availability right now. Please try again or use the enquiry form.",
        );
      })
      .finally(() => {
        if (!active) return;
        setLoadingMonth(false);
        setLoadingSlots(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [monthKey, selectedDateKey, timeZone, fetchAvailability, applyAvailability]);

  const minMonthKey = useMemo(() => {
    return todayKey ? todayKey.slice(0, 7) : monthKey;
  }, [todayKey, monthKey]);

  const maxMonthKey = useMemo(() => {
    return maxDateKey
      ? maxDateKey.slice(0, 7)
      : minMonthKey
        ? addMonths(minMonthKey, 2)
        : "";
  }, [maxDateKey, minMonthKey]);

  const canGoPrev = Boolean(monthKey && minMonthKey && monthKey > minMonthKey);
  const canGoNext = Boolean(monthKey && maxMonthKey && monthKey < maxMonthKey);

  const weekdayOffset = useMemo(() => getMondayFirstOffset(monthKey), [monthKey]);
  const hasAnyAvailableInMonth = useMemo(
    () => monthDays.some((d) => d.status === "available"),
    [monthDays],
  );

  function goToStep(nextStep: BookingStep) {
    setStep(nextStep);
    const label = STEPS.find((s) => s.step === nextStep)?.label ?? "";
    setStepAnnouncement(`Step ${nextStep} of 4: ${label}`);
    requestAnimationFrame(() => {
      stepHeadingRef.current?.focus();
    });
  }

  function handleSelectDate(dateKey: string) {
    setLoadingSlots(true);
    setSelectedDateKey(dateKey);
    setSelectedSlot(null);
    setSubmitError(null);
    setIdempotencyKey(createAttemptKey());
  }

  function handleSelectSlot(slot: AvailableSlot) {
    setSelectedSlot(slot);
    setSubmitError(null);
    setIdempotencyKey(createAttemptKey());
  }

  function validateDetails(current: BookingDetails): FieldErrors {
    const next: FieldErrors = {};
    if (current.name.trim().length < 2) next.name = "Enter your full name.";
    if (current.company.trim().length < 2) next.company = "Enter your company name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())) {
      next.email = "Enter a valid work email address.";
    }
    if (current.phone.trim().length < 7) {
      next.phone = "Enter a valid phone or WhatsApp number.";
    }
    if (current.sector.trim().length < 2) {
      next.sector = "Enter your industry or sector.";
    }
    if (current.location.trim().length < 2) {
      next.location = "Enter your city and country.";
    }
    if (!current.consent) {
      next.consent =
        "Please confirm consent so Upstegy can contact you about this call.";
    }
    return next;
  }

  function handleReviewBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateDetails(details);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    setSubmitError(null);
    goToStep(4);
  }

  async function handleConfirmBooking() {
    if (!selectedDateKey || !selectedSlot) {
      goToStep(1);
      return;
    }

    setSubmitError(null);
    setSubmitting(true);

    const attemptKey = idempotencyKey || createAttemptKey();
    if (!idempotencyKey) {
      setIdempotencyKey(attemptKey);
    }

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idempotencyKey: attemptKey,
          dateKey: selectedDateKey,
          startUtc: selectedSlot.startUtc,
          visitorTimeZone: timeZone,
          format: details.format,
          name: details.name,
          company: details.company,
          website: details.website,
          email: details.email,
          phone: details.phone,
          sector: details.sector,
          location: details.location,
          topic: details.topic,
          consent: details.consent,
        }),
      });

      const data = await response.json();

      if (response.status === 409) {
        setSubmitError(
          data.error ??
            "That time slot was just taken. Please select another available time below.",
        );
        setSelectedSlot(null);
        setIdempotencyKey(createAttemptKey());
        await refreshAvailability(monthKey, selectedDateKey, timeZone);
        goToStep(2);
        return;
      }

      if (!response.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors as FieldErrors);
          goToStep(3);
        }
        setSubmitError(
          data.error ?? "Unable to save your booking. Please review your details.",
        );
        return;
      }

      try {
        window.sessionStorage.setItem(
          LAST_BOOKING_STORAGE_KEY,
          JSON.stringify(data as ConfirmedBookingPayload),
        );
      } catch {
        // Ignore storage errors and still navigate
      }
      router.push("/booking-confirmed");
    } catch {
      setSubmitError(
        "The booking request could not be completed. Please check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Screen-reader step change announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {stepAnnouncement}
      </div>

      {/* Progress Indicator */}
      <nav aria-label="Booking progress" className="mb-6">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STEPS.map((item) => {
            const isActive = step === item.step;
            const isCompleted = step > item.step;
            return (
              <li
                key={item.step}
                aria-current={isActive ? "step" : undefined}
                className={`flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-[#05074d] bg-[#05074d] text-white"
                    : isCompleted
                      ? "border-[#263eff]/30 bg-[#eef2ff] text-[#05074d]"
                      : "border-base-200 bg-[#f4f4f4] text-base-content/55"
                }`}
              >
                <span
                  className={`inline-flex size-5 shrink-0 items-center justify-center rounded-full text-[0.6875rem] font-semibold ${
                    isActive
                      ? "bg-[#263eff] text-white"
                      : isCompleted
                        ? "bg-[#263eff] text-white"
                        : "bg-white text-base-content/60"
                  }`}
                >
                  {item.step}
                </span>
                <span className="truncate">{item.label}</span>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Focused Step Panel */}
      <div className="booking-blob-panel rounded-3xl border border-base-200 p-6 md:p-9">
        <span aria-hidden className="booking-blob-panel__orb booking-blob-panel__orb--a" />
        <span aria-hidden className="booking-blob-panel__orb booking-blob-panel__orb--b" />
        <span aria-hidden className="booking-blob-panel__orb booking-blob-panel__orb--c" />
        {submitError ? (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 rounded-2xl border border-[#e11d48]/25 bg-[#fff1f2] p-4 text-xs text-[#9f1239]"
          >
            <HiExclamationCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>{submitError}</span>
          </div>
        ) : null}

        {/* STEP 1: CHOOSE A DATE */}
        {step === 1 ? (
          <div>
            <h2
              ref={stepHeadingRef}
              tabIndex={-1}
              className="text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-[1.15] font-medium tracking-[-0.025em] text-[#05074d] outline-none"
            >
              Choose a date for your strategy call
            </h2>
            <p className="mt-2 text-sm leading-[1.6] text-base-content/75">
              Select a date on the calendar below to see available times.
            </p>

            {fetchError ? (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#e11d48]/25 bg-[#fff1f2] p-4 text-xs text-[#9f1239]"
              >
                <HiExclamationCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>{fetchError}</span>
              </div>
            ) : null}

            <div className="mt-6 rounded-2xl bg-white p-5 md:p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-medium text-[#05074d] md:text-lg">
                  {formatMonthHeading(monthKey)}
                </h3>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!canGoPrev) return;
                      setLoadingMonth(true);
                      setMonthKey(addMonths(monthKey, -1));
                    }}
                    disabled={!canGoPrev}
                    aria-label="Previous month"
                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-[10px] border border-base-300 bg-white text-[#05074d] transition-colors hover:border-[#05074d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <HiChevronLeft className="size-4" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!canGoNext) return;
                      setLoadingMonth(true);
                      setMonthKey(addMonths(monthKey, 1));
                    }}
                    disabled={!canGoNext}
                    aria-label="Next month"
                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-[10px] border border-base-300 bg-white text-[#05074d] transition-colors hover:border-[#05074d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <HiChevronRight className="size-4" aria-hidden />
                  </button>
                </div>
              </div>

              <div
                className="mt-5"
                role="grid"
                aria-label={`Calendar for ${formatMonthHeading(monthKey)}`}
              >
                <div className="grid grid-cols-7 gap-1.5 text-center" role="row">
                  {WEEKDAYS_MON_FIRST.map((day) => (
                    <div
                      key={day}
                      role="columnheader"
                      className="py-1.5 text-[0.6875rem] font-semibold tracking-[0.06em] text-base-content/55 uppercase"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {loadingMonth && monthDays.length === 0 ? (
                  <div className="grid grid-cols-7 gap-1.5 pt-1">
                    {Array.from({ length: 35 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-11 animate-pulse rounded-xl bg-[#f4f4f4]"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-7 gap-1.5 pt-1">
                    {Array.from({ length: weekdayOffset }).map((_, i) => (
                      <div key={`empty-${i}`} aria-hidden className="h-11" />
                    ))}

                    {monthDays.map((dayObj) => {
                      const isSelected = selectedDateKey === dayObj.dateKey;
                      const isToday = todayKey === dayObj.dateKey;
                      const isAvailable = dayObj.status === "available";
                      const isFullyBooked = dayObj.status === "fully_booked";

                      const statusText =
                        dayObj.status === "available"
                          ? `${dayObj.availableCount} slots available`
                          : dayObj.status === "fully_booked"
                            ? "Fully booked"
                            : dayObj.status === "past"
                              ? "Past date"
                              : dayObj.status === "out_of_horizon"
                                ? "Outside booking window"
                                : "Unavailable";

                      return (
                        <button
                          key={dayObj.dateKey}
                          type="button"
                          disabled={!isAvailable}
                          onClick={() => handleSelectDate(dayObj.dateKey)}
                          aria-pressed={isSelected}
                          aria-current={isToday ? "date" : undefined}
                          aria-label={`${formatDateHeading(dayObj.dateKey)} — ${statusText}`}
                          className={`relative flex h-11 flex-col items-center justify-center rounded-xl text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff] ${
                            isSelected
                              ? "bg-[#263eff] text-white shadow-sm"
                              : isAvailable
                                ? "cursor-pointer border border-base-300/80 bg-white text-[#05074d] hover:border-[#263eff] hover:bg-[#eef2ff]"
                                : isFullyBooked
                                  ? "cursor-not-allowed bg-[#e4e4e4] text-base-content/50"
                                  : "cursor-not-allowed bg-transparent text-base-content/30 line-through"
                          }`}
                        >
                          <span>{dayObj.day}</span>
                          {isToday ? (
                            <span
                              className={`mt-0.5 size-1 rounded-full ${
                                isSelected ? "bg-white" : "bg-[#263eff]"
                              }`}
                              aria-hidden
                            />
                          ) : isFullyBooked ? (
                            <span className="text-[0.5625rem] leading-none font-semibold uppercase">
                              Full
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-base-200 pt-4 text-[0.6875rem] text-base-content/70">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block size-2.5 rounded border border-base-300 bg-white" />
                  Available
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block size-2.5 rounded bg-[#263eff]" />
                  Selected
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block size-1.5 rounded-full bg-[#263eff]" />
                  Today
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="line-through">12</span>
                  Unavailable / past
                </span>
              </div>

              {!loadingMonth && !hasAnyAvailableInMonth ? (
                <p className="mt-4 rounded-xl bg-[#f4f4f4] p-3.5 text-center text-xs font-medium text-base-content/75">
                  No dates available this month. Try the next month using the
                  arrows above.
                </p>
              ) : null}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-medium text-[#05074d]">
                {selectedDateKey
                  ? `Selected: ${formatDateHeading(selectedDateKey)}`
                  : "Select a date above to continue."}
              </p>

              <button
                type="button"
                disabled={!selectedDateKey}
                onClick={() => goToStep(2)}
                className="btn btn-sharp btn-sharp--navy w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              >
                <span className="btn-sharp__label">Continue to choose a time</span>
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
              </button>
            </div>
          </div>
        ) : null}

        {/* STEP 2: CHOOSE A TIME */}
        {step === 2 ? (
          <div>
            <h2
              ref={stepHeadingRef}
              tabIndex={-1}
              className="text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-[1.15] font-medium tracking-[-0.025em] text-[#05074d] outline-none"
            >
              Choose a time
            </h2>
            <p className="mt-2 text-sm leading-[1.6] text-base-content/75">
              Available {bookingConfig.callDurationMinutes}-minute slots for{" "}
              <span className="font-medium text-[#05074d]">
                {selectedDateKey ? formatDateHeading(selectedDateKey) : ""}
              </span>
              .
            </p>

            {/* Time Zone Bar */}
            <div className="mt-5 flex flex-col gap-2 rounded-2xl bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <label
                htmlFor="booking-timezone"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#05074d]"
              >
                <HiGlobeAlt className="size-4 text-[#263eff]" aria-hidden />
                <span>Time zone</span>
              </label>
              <select
                id="booking-timezone"
                value={timeZone}
                onChange={(event) => {
                  setLoadingSlots(true);
                  setTimeZone(event.target.value);
                  setSelectedSlot(null);
                }}
                className="cursor-pointer rounded-lg border border-base-300 bg-white px-3 py-1.5 text-xs font-medium text-[#05074d] outline-none focus-visible:border-[#263eff]"
              >
                {bookingTimeZones.map((tz) => (
                  <option key={tz.value} value={tz.value}>
                    {tz.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Available Slots */}
            <div className="mt-5 rounded-2xl bg-white p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-base-200 pb-3">
                <span className="text-sm font-medium text-[#05074d]">
                  Available slots
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-base-content/65">
                  <HiClock className="size-3.5 text-[#263eff]" aria-hidden />
                  <span>{timeZone}</span>
                </span>
              </div>

              {loadingSlots ? (
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-12 animate-pulse rounded-xl bg-[#f4f4f4]"
                    />
                  ))}
                </div>
              ) : slots.length === 0 ? (
                <div className="mt-4 rounded-xl bg-[#f4f4f4] p-5 text-center">
                  <p className="text-sm font-medium text-[#05074d]">
                    No available times on this date.
                  </p>
                  <p className="mt-1 text-xs text-base-content/70">
                    Please go back and choose another date on the calendar.
                  </p>
                </div>
              ) : (
                <div
                  className="mt-4 grid gap-2.5 sm:grid-cols-2"
                  role="radiogroup"
                  aria-label={`Available time slots in ${timeZone}`}
                >
                  {slots.map((slot) => {
                    const isChosen = selectedSlot?.startUtc === slot.startUtc;
                    return (
                      <button
                        key={slot.startUtc}
                        type="button"
                        role="radio"
                        aria-checked={isChosen}
                        onClick={() => handleSelectSlot(slot)}
                        className={`flex cursor-pointer flex-col items-start rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff] ${
                          isChosen
                            ? "border-[#263eff] bg-[#263eff] text-white"
                            : "border-base-300 bg-white text-[#05074d] hover:border-[#263eff] hover:bg-[#eef2ff]"
                        }`}
                      >
                        <span className="text-sm font-medium">
                          {slot.visitorTimeLabel}
                        </span>
                        {timeZone !== bookingConfig.businessTimeZone ? (
                          <span
                            className={`mt-0.5 text-[0.6875rem] ${
                              isChosen ? "text-white/85" : "text-base-content/55"
                            }`}
                          >
                            {slot.businessTimeLabel} IST
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => goToStep(1)}
                className="inline-flex min-h-[2.75rem] cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#05074d]/20 bg-white px-4 py-2.5 text-sm font-normal text-[#05074d] transition-colors hover:border-[#05074d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
              >
                <HiArrowLeft className="size-4" aria-hidden />
                <span>Back to dates</span>
              </button>

              <button
                type="button"
                disabled={!selectedSlot}
                onClick={() => goToStep(3)}
                className="btn btn-sharp btn-sharp--navy w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              >
                <span className="btn-sharp__label">Continue to your details</span>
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
              </button>
            </div>
          </div>
        ) : null}

        {/* STEP 3: YOUR DETAILS */}
        {step === 3 ? (
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-[1.15] font-medium tracking-[-0.025em] text-[#05074d] outline-none"
                >
                  Your details
                </h2>
                <p className="mt-2 text-sm leading-[1.6] text-base-content/75">
                  Share your contact details and a short note so the Upstegy team
                  can prepare for your call.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDetails({
                    format: bookingConfig.meetingFormats[0],
                    name: "Demo Visitor",
                    company: "Demo Company Pvt Ltd",
                    website: "https://example.com",
                    email: "demo@example.com",
                    phone: "+91 00000 00000",
                    sector: "Consulting & Services",
                    location: "Calicut, India",
                    topic:
                      "Demo strategy call request to test scheduling and confirmation.",
                    consent: true,
                  });
                  setErrors({});
                }}
                className="inline-flex cursor-pointer items-center rounded-lg border border-[#263eff]/30 bg-white px-3 py-1.5 text-xs font-medium text-[#263eff] transition-colors hover:border-[#263eff] hover:bg-[#eef2ff]"
              >
                Fill demo details
              </button>
            </div>

            <form
              className="mt-6 rounded-2xl bg-white p-6 text-[#05074d] md:p-8"
              onSubmit={handleReviewBooking}
              noValidate
            >
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="booking-format"
                    className="block text-xs font-medium text-[#05074d]"
                  >
                    Meeting format
                  </label>
                  <select
                    id="booking-format"
                    value={details.format}
                    onChange={(e) =>
                      setDetails((prev) => ({ ...prev, format: e.target.value }))
                    }
                    className="mt-1 w-full cursor-pointer border-b border-base-300 bg-white py-2.5 text-sm text-[#05074d] focus:border-[#263eff] focus:outline-none"
                  >
                    {bookingConfig.meetingFormats.map((format) => (
                      <option key={format} value={format}>
                        {format}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium text-[#05074d]"
                    >
                      Full name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      autoComplete="name"
                      value={details.name}
                      onChange={(e) => {
                        setDetails((prev) => ({ ...prev, name: e.target.value }));
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "booking-name-err" : undefined}
                      className={`mt-1 w-full border-b bg-transparent py-2 text-sm text-[#05074d] placeholder:text-base-content/45 focus:outline-none ${
                        errors.name
                          ? "border-[#e11d48] focus:border-[#e11d48]"
                          : "border-base-300 focus:border-[#263eff]"
                      }`}
                      required
                    />
                    {errors.name ? (
                      <p id="booking-name-err" className="mt-1 text-xs text-[#e11d48]">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-company"
                      className="block text-xs font-medium text-[#05074d]"
                    >
                      Company name
                    </label>
                    <input
                      id="booking-company"
                      type="text"
                      value={details.company}
                      onChange={(e) => {
                        setDetails((prev) => ({ ...prev, company: e.target.value }));
                        setErrors((prev) => ({ ...prev, company: undefined }));
                      }}
                      placeholder="Company name"
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={
                        errors.company ? "booking-company-err" : undefined
                      }
                      className={`mt-1 w-full border-b bg-transparent py-2 text-sm text-[#05074d] placeholder:text-base-content/45 focus:outline-none ${
                        errors.company
                          ? "border-[#e11d48] focus:border-[#e11d48]"
                          : "border-base-300 focus:border-[#263eff]"
                      }`}
                      required
                    />
                    {errors.company ? (
                      <p id="booking-company-err" className="mt-1 text-xs text-[#e11d48]">
                        {errors.company}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-medium text-[#05074d]"
                    >
                      Work email
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      autoComplete="email"
                      value={details.email}
                      onChange={(e) => {
                        setDetails((prev) => ({ ...prev, email: e.target.value }));
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "booking-email-err" : undefined}
                      className={`mt-1 w-full border-b bg-transparent py-2 text-sm text-[#05074d] placeholder:text-base-content/45 focus:outline-none ${
                        errors.email
                          ? "border-[#e11d48] focus:border-[#e11d48]"
                          : "border-base-300 focus:border-[#263eff]"
                      }`}
                      required
                    />
                    {errors.email ? (
                      <p id="booking-email-err" className="mt-1 text-xs text-[#e11d48]">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-medium text-[#05074d]"
                    >
                      Phone or WhatsApp
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      autoComplete="tel"
                      value={details.phone}
                      onChange={(e) => {
                        setDetails((prev) => ({ ...prev, phone: e.target.value }));
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+91 or GCC number"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "booking-phone-err" : undefined}
                      className={`mt-1 w-full border-b bg-transparent py-2 text-sm text-[#05074d] placeholder:text-base-content/45 focus:outline-none ${
                        errors.phone
                          ? "border-[#e11d48] focus:border-[#e11d48]"
                          : "border-base-300 focus:border-[#263eff]"
                      }`}
                      required
                    />
                    {errors.phone ? (
                      <p id="booking-phone-err" className="mt-1 text-xs text-[#e11d48]">
                        {errors.phone}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-sector"
                      className="block text-xs font-medium text-[#05074d]"
                    >
                      Sector
                    </label>
                    <input
                      id="booking-sector"
                      type="text"
                      value={details.sector}
                      onChange={(e) => {
                        setDetails((prev) => ({ ...prev, sector: e.target.value }));
                        setErrors((prev) => ({ ...prev, sector: undefined }));
                      }}
                      placeholder="e.g. Manufacturing, Education"
                      aria-invalid={Boolean(errors.sector)}
                      aria-describedby={errors.sector ? "booking-sector-err" : undefined}
                      className={`mt-1 w-full border-b bg-transparent py-2 text-sm text-[#05074d] placeholder:text-base-content/45 focus:outline-none ${
                        errors.sector
                          ? "border-[#e11d48] focus:border-[#e11d48]"
                          : "border-base-300 focus:border-[#263eff]"
                      }`}
                      required
                    />
                    {errors.sector ? (
                      <p id="booking-sector-err" className="mt-1 text-xs text-[#e11d48]">
                        {errors.sector}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-location"
                      className="block text-xs font-medium text-[#05074d]"
                    >
                      City and country
                    </label>
                    <input
                      id="booking-location"
                      type="text"
                      value={details.location}
                      onChange={(e) => {
                        setDetails((prev) => ({ ...prev, location: e.target.value }));
                        setErrors((prev) => ({ ...prev, location: undefined }));
                      }}
                      placeholder="e.g. Calicut, India or Dubai, UAE"
                      aria-invalid={Boolean(errors.location)}
                      aria-describedby={
                        errors.location ? "booking-location-err" : undefined
                      }
                      className={`mt-1 w-full border-b bg-transparent py-2 text-sm text-[#05074d] placeholder:text-base-content/45 focus:outline-none ${
                        errors.location
                          ? "border-[#e11d48] focus:border-[#e11d48]"
                          : "border-base-300 focus:border-[#263eff]"
                      }`}
                      required
                    />
                    {errors.location ? (
                      <p
                        id="booking-location-err"
                        className="mt-1 text-xs text-[#e11d48]"
                      >
                        {errors.location}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-website"
                    className="block text-xs font-medium text-[#05074d]"
                  >
                    Website (optional)
                  </label>
                  <input
                    id="booking-website"
                    type="url"
                    value={details.website}
                    onChange={(e) =>
                      setDetails((prev) => ({ ...prev, website: e.target.value }))
                    }
                    placeholder="https://company.com"
                    className="mt-1 w-full border-b border-base-300 bg-transparent py-2 text-sm text-[#05074d] placeholder:text-base-content/45 focus:border-[#263eff] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-topic"
                    className="block text-xs font-medium text-[#05074d]"
                  >
                    What would you like to discuss?
                  </label>
                  <textarea
                    id="booking-topic"
                    rows={3}
                    value={details.topic}
                    onChange={(e) =>
                      setDetails((prev) => ({ ...prev, topic: e.target.value }))
                    }
                    placeholder="A brief note on the business issue, project or decision."
                    className="mt-1 w-full resize-y border-b border-base-300 bg-transparent py-2 text-sm text-[#05074d] placeholder:text-base-content/45 focus:border-[#263eff] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-[1.55] text-base-content/80">
                    <input
                      type="checkbox"
                      checked={details.consent}
                      onChange={(e) => {
                        setDetails((prev) => ({ ...prev, consent: e.target.checked }));
                        setErrors((prev) => ({ ...prev, consent: undefined }));
                      }}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={
                        errors.consent ? "booking-consent-err" : undefined
                      }
                      className="checkbox checkbox-xs mt-0.5 rounded border-base-300 bg-white checked:border-[#263eff] checked:bg-[#263eff] checked:text-white"
                      required
                    />
                    <span>
                      I agree to Upstegy contacting me about this enquiry by
                      email, phone or WhatsApp. See our{" "}
                      <Link
                        href="/privacy-policy"
                        className="font-medium text-[#263eff] underline underline-offset-4 hover:text-[#05074d]"
                      >
                        privacy policy
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.consent ? (
                    <p
                      id="booking-consent-err"
                      className="mt-1 text-xs text-[#e11d48]"
                    >
                      {errors.consent}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => goToStep(2)}
                  className="inline-flex min-h-[2.75rem] cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#05074d]/20 bg-white px-4 py-2.5 text-sm font-normal text-[#05074d] transition-colors hover:border-[#05074d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff]"
                >
                  <HiArrowLeft className="size-4" aria-hidden />
                  <span>Back to time</span>
                </button>

                <button
                  type="submit"
                  className="btn btn-sharp btn-sharp--navy w-full cursor-pointer sm:w-auto"
                >
                  <span className="btn-sharp__label">Review booking</span>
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
                </button>
              </div>
            </form>
          </div>
        ) : null}

        {/* STEP 4: CONFIRM */}
        {step === 4 ? (
          <div>
            <h2
              ref={stepHeadingRef}
              tabIndex={-1}
              className="text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-[1.15] font-medium tracking-[-0.025em] text-[#05074d] outline-none"
            >
              Confirm your booking
            </h2>
            <p className="mt-2 text-sm leading-[1.6] text-base-content/75">
              Review your selected date, time, and contact details before
              confirming.
            </p>

            <div className="mt-6 space-y-5 rounded-2xl bg-white p-6">
              <div className="flex flex-wrap items-center justify-start gap-x-5 gap-y-2 border-b border-base-200 pb-4 text-sm text-[#05074d]">
                <span className="inline-flex items-center gap-2 font-medium">
                  <HiCalendarDays className="size-4 text-[#263eff]" aria-hidden />
                  <span>
                    {selectedDateKey ? formatDateHeading(selectedDateKey) : ""}
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 font-medium">
                  <HiClock className="size-4 text-[#ea580c]" aria-hidden />
                  <span>
                    {selectedSlot?.visitorTimeLabel} ({timeZone})
                  </span>
                </span>
              </div>

              <dl className="grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-base-content/55 uppercase">
                    <HiClock className="size-3.5 text-[#059669]" aria-hidden />
                    <span>Call duration</span>
                  </dt>
                  <dd className="mt-1 font-medium text-[#05074d]">
                    {bookingConfig.callDurationMinutes} minutes
                  </dd>
                </div>
                <div>
                  <dt className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-base-content/55 uppercase">
                    <HiVideoCamera className="size-3.5 text-[#6d28d9]" aria-hidden />
                    <span>Meeting format</span>
                  </dt>
                  <dd className="mt-1 font-medium text-[#05074d]">
                    {details.format}
                  </dd>
                </div>
                <div>
                  <dt className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-base-content/55 uppercase">
                    <HiUser className="size-3.5 text-[#05074d]" aria-hidden />
                    <span>Name &amp; company</span>
                  </dt>
                  <dd className="mt-1 text-[#05074d]">
                    {details.name} · {details.company}
                  </dd>
                </div>
                <div>
                  <dt className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-base-content/55 uppercase">
                    <HiPhone className="size-3.5 text-[#e11d48]" aria-hidden />
                    <span>Email &amp; phone</span>
                  </dt>
                  <dd className="mt-1 text-[#05074d]">
                    {details.email} · {details.phone}
                  </dd>
                </div>
                <div>
                  <dt className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-base-content/55 uppercase">
                    <HiMapPin className="size-3.5 text-[#d97706]" aria-hidden />
                    <span>Sector &amp; location</span>
                  </dt>
                  <dd className="mt-1 text-[#05074d]">
                    {details.sector} · {details.location}
                  </dd>
                </div>
                {details.website.trim() ? (
                  <div>
                    <dt className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-base-content/55 uppercase">
                      <HiGlobeAlt className="size-3.5 text-[#263eff]" aria-hidden />
                      <span>Website</span>
                    </dt>
                    <dd className="mt-1 text-[#05074d]">{details.website}</dd>
                  </div>
                ) : null}
                {details.topic.trim() ? (
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold tracking-[0.08em] text-base-content/55 uppercase">
                      Discussion note
                    </dt>
                    <dd className="mt-1 text-base-content/85">{details.topic}</dd>
                  </div>
                ) : null}
              </dl>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                disabled={submitting}
                onClick={() => goToStep(3)}
                className="inline-flex min-h-[2.75rem] cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#05074d]/20 bg-white px-4 py-2.5 text-sm font-normal text-[#05074d] transition-colors hover:border-[#05074d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263eff] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <HiArrowLeft className="size-4" aria-hidden />
                <span>Back to details</span>
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleConfirmBooking()}
                className="btn btn-sharp btn-sharp--navy w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <span className="btn-sharp__label">
                  {submitting ? "Confirming..." : "Confirm strategy call"}
                </span>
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
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
