import { NextRequest, NextResponse } from "next/server";
import { bookingConfig } from "@/lib/booking-config";
import {
  createBookingAtomic,
  formatSlotRange,
  isValidTimeZone,
} from "@/lib/booking-store";

type BookingPayload = {
  idempotencyKey?: unknown;
  dateKey?: unknown;
  startUtc?: unknown;
  visitorTimeZone?: unknown;
  format?: unknown;
  name?: unknown;
  company?: unknown;
  website?: unknown;
  email?: unknown;
  phone?: unknown;
  sector?: unknown;
  location?: unknown;
  topic?: unknown;
  consent?: unknown;
};

export async function POST(request: NextRequest) {
  let body: BookingPayload;
  try {
    body = (await request.json()) as BookingPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const idempotencyKey = String(body.idempotencyKey ?? "").trim();
  const dateKey = String(body.dateKey ?? "").trim();
  const startUtc = String(body.startUtc ?? "").trim();
  const rawTz = String(body.visitorTimeZone ?? bookingConfig.businessTimeZone).trim();
  const visitorTimeZone = isValidTimeZone(rawTz)
    ? rawTz
    : bookingConfig.businessTimeZone;
  const format = String(body.format ?? "").trim();
  const name = String(body.name ?? "").trim();
  const company = String(body.company ?? "").trim();
  const website = String(body.website ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const sector = String(body.sector ?? "").trim();
  const location = String(body.location ?? "").trim();
  const topic = String(body.topic ?? "").trim();
  const consent = Boolean(body.consent);

  const fieldErrors: Record<string, string> = {};

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
    fieldErrors.dateKey = "Select a valid date.";
  }
  if (!startUtc || Number.isNaN(Date.parse(startUtc))) {
    fieldErrors.startUtc = "Select an available time slot.";
  }
  if (
    !bookingConfig.meetingFormats.includes(
      format as (typeof bookingConfig.meetingFormats)[number],
    )
  ) {
    fieldErrors.format = "Select a valid meeting format.";
  }
  if (name.length < 2) {
    fieldErrors.name = "Enter your full name (at least 2 characters).";
  }
  if (company.length < 2) {
    fieldErrors.company = "Enter your company name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "Enter a valid work email address.";
  }
  if (phone.length < 7) {
    fieldErrors.phone = "Enter a valid phone or WhatsApp number.";
  }
  if (sector.length < 2) {
    fieldErrors.sector = "Enter your industry or sector.";
  }
  if (location.length < 2) {
    fieldErrors.location = "Enter your city and country.";
  }
  if (!consent) {
    fieldErrors.consent =
      "Please confirm consent so Upstegy can contact you about this call.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors },
      { status: 400 },
    );
  }

  const safeIdempotency =
    idempotencyKey.length >= 8
      ? idempotencyKey
      : `${dateKey}:${startUtc}:${email.toLowerCase()}`;

  const result = await createBookingAtomic({
    idempotencyKey: safeIdempotency,
    dateKey,
    startUtc,
    visitorTimeZone,
    format,
    name,
    company,
    website,
    email,
    phone,
    sector,
    location,
    topic,
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: result.status },
    );
  }

  const { booking, deduplicated } = result;
  const startDate = new Date(booking.startUtc);
  const endDate = new Date(booking.endUtc);

  const dateLabel = new Intl.DateTimeFormat("en-US", {
    timeZone: booking.visitorTimeZone,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(startDate);

  const visitorTimeRange = formatSlotRange(
    startDate,
    endDate,
    booking.visitorTimeZone,
  );
  const businessTimeRange = formatSlotRange(
    startDate,
    endDate,
    booking.businessTimeZone,
  );

  // No transactional email provider is configured in this project yet;
  // do not claim an email was sent.
  return NextResponse.json(
    {
      booking: {
        id: booking.id,
        dateKey: booking.dateKey,
        startUtc: booking.startUtc,
        endUtc: booking.endUtc,
        durationMinutes: booking.durationMinutes,
        visitorTimeZone: booking.visitorTimeZone,
        businessTimeZone: booking.businessTimeZone,
        format: booking.format,
        name: booking.name,
        company: booking.company,
        email: booking.email,
      },
      deduplicated,
      emailSent: false,
      formatted: {
        dateLabel,
        visitorTimeRange,
        businessTimeRange,
      },
    },
    { status: deduplicated ? 200 : 201 },
  );
}
