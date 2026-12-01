import { NextRequest, NextResponse } from "next/server";
import { bookingConfig } from "@/lib/booking-config";
import {
  getDateSlots,
  getMonthAvailability,
  isValidTimeZone,
} from "@/lib/booking-store";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const rawMonth = searchParams.get("month");
  const rawDate = searchParams.get("date");
  const rawTz = searchParams.get("tz") ?? bookingConfig.businessTimeZone;

  const visitorTimeZone = isValidTimeZone(rawTz)
    ? rawTz
    : bookingConfig.businessTimeZone;

  const now = new Date();
  let year = now.getUTCFullYear();
  let monthZeroBased = now.getUTCMonth();

  if (rawMonth && /^\d{4}-\d{2}$/.test(rawMonth)) {
    const [y, m] = rawMonth.split("-").map(Number);
    if (y >= 2024 && y <= 2100 && m >= 1 && m <= 12) {
      year = y;
      monthZeroBased = m - 1;
    }
  }

  const monthData = await getMonthAvailability(
    year,
    monthZeroBased,
    visitorTimeZone,
  );

  let selectedDateResult:
    | {
        dateKey: string;
        status: string;
        slots: Awaited<ReturnType<typeof getDateSlots>>["slots"];
      }
    | undefined;

  if (rawDate && /^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
    const slotsResult = await getDateSlots(rawDate, visitorTimeZone);
    selectedDateResult = {
      dateKey: rawDate,
      status: slotsResult.status,
      slots: slotsResult.slots,
    };
  }

  return NextResponse.json(
    {
      businessTimeZone: bookingConfig.businessTimeZone,
      visitorTimeZone,
      callDurationMinutes: bookingConfig.callDurationMinutes,
      bufferMinutes: bookingConfig.bufferMinutes,
      minAdvanceNoticeMinutes: bookingConfig.minAdvanceNoticeMinutes,
      maxBookingHorizonDays: bookingConfig.maxBookingHorizonDays,
      todayKey: monthData.todayKey,
      maxDateKey: monthData.maxDateKey,
      month: `${year}-${String(monthZeroBased + 1).padStart(2, "0")}`,
      days: monthData.days,
      selectedDate: selectedDateResult,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );
}
