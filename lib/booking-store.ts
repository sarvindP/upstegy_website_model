import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { bookingConfig } from "@/lib/booking-config";

export type StoredBooking = {
  id: string;
  idempotencyKey: string;
  dateKey: string;
  startUtc: string;
  endUtc: string;
  durationMinutes: number;
  businessTimeZone: string;
  visitorTimeZone: string;
  format: string;
  name: string;
  company: string;
  website: string;
  email: string;
  phone: string;
  sector: string;
  location: string;
  topic: string;
  createdAtUtc: string;
};

export type AvailableSlot = {
  startUtc: string;
  endUtc: string;
  businessTimeLabel: string;
  visitorTimeLabel: string;
};

export type DayAvailabilityStatus =
  | "available"
  | "fully_booked"
  | "unavailable"
  | "past"
  | "out_of_horizon";

export type MonthDayAvailability = {
  dateKey: string;
  day: number;
  status: DayAvailabilityStatus;
  availableCount: number;
};

const DATA_FILE = path.join(process.cwd(), ".data", "strategy-bookings.json");
const FALLBACK_FILE = path.join(os.tmpdir(), "upstegy-strategy-bookings.json");

let writeQueue: Promise<void> = Promise.resolve();

function withStoreLock<T>(fn: () => Promise<T>): Promise<T> {
  const result = writeQueue.then(fn, fn);
  writeQueue = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

async function resolveStorePath(): Promise<string> {
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    return DATA_FILE;
  } catch {
    return FALLBACK_FILE;
  }
}

async function readBookings(): Promise<StoredBooking[]> {
  const filePath = await resolveStorePath();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredBooking[]) : [];
  } catch {
    return [];
  }
}

async function writeBookings(bookings: StoredBooking[]): Promise<void> {
  const filePath = await resolveStorePath();
  const tmpPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(bookings, null, 2), "utf8");
  await fs.rename(tmpPath, filePath);
}

/** Convert a date + minutes-from-midnight in businessTimeZone (IST UTC+05:30) to UTC Date. */
function businessLocalToUtc(dateKey: string, minutesFromMidnight: number): Date {
  const [year, month, day] = dateKey.split("-").map(Number);
  // Asia/Kolkata has a fixed UTC+05:30 offset (330 minutes)
  const utcMs =
    Date.UTC(year, month - 1, day, 0, minutesFromMidnight, 0, 0) -
    330 * 60 * 1000;
  return new Date(utcMs);
}

export function getBusinessDateKey(date: Date): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: bookingConfig.businessTimeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(date);
}

export function getWeekdayInBusinessTz(dateKey: string): number {
  const noonUtc = businessLocalToUtc(dateKey, 12 * 60);
  const weekdayStr = new Intl.DateTimeFormat("en-US", {
    timeZone: bookingConfig.businessTimeZone,
    weekday: "short",
  }).format(noonUtc);
  const map: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  return map[weekdayStr] ?? 0;
}

export function formatSlotRange(startUtc: Date, endUtc: Date, timeZone: string): string {
  const safeTz = isValidTimeZone(timeZone)
    ? timeZone
    : bookingConfig.businessTimeZone;
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: safeTz,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return `${fmt.format(startUtc)} – ${fmt.format(endUtc)}`;
}

export function isValidTimeZone(tz: string): boolean {
  try {
    Intl.DateTimeFormat(undefined, { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

function getCandidateWindowsForDate(dateKey: string) {
  const override = bookingConfig.dateOverrides.find((o) => o.date === dateKey);
  if (override?.closed) return [];
  if (override?.windows) return override.windows;

  const weekday = getWeekdayInBusinessTz(dateKey);
  if (!bookingConfig.workingDays.includes(weekday)) return [];

  return bookingConfig.defaultWindows;
}

function generateCandidateSlotsForDate(dateKey: string): { startUtc: Date; endUtc: Date }[] {
  const windows = getCandidateWindowsForDate(dateKey);
  if (windows.length === 0) return [];

  const step = bookingConfig.callDurationMinutes + bookingConfig.bufferMinutes;
  const slots: { startUtc: Date; endUtc: Date }[] = [];

  for (const win of windows) {
    for (
      let startMin = win.startMinutes;
      startMin + bookingConfig.callDurationMinutes <= win.endMinutes;
      startMin += step
    ) {
      const startUtc = businessLocalToUtc(dateKey, startMin);
      const endUtc = businessLocalToUtc(
        dateKey,
        startMin + bookingConfig.callDurationMinutes,
      );
      slots.push({ startUtc, endUtc });
    }
  }

  return slots;
}

function overlapsWithBuffer(
  candidateStart: Date,
  candidateEnd: Date,
  existingStart: Date,
  existingEnd: Date,
): boolean {
  const bufferMs = bookingConfig.bufferMinutes * 60 * 1000;
  return (
    candidateStart.getTime() < existingEnd.getTime() + bufferMs &&
    candidateEnd.getTime() + bufferMs > existingStart.getTime()
  );
}

export async function getDateSlots(
  dateKey: string,
  visitorTimeZone: string,
): Promise<{
  status: DayAvailabilityStatus;
  slots: AvailableSlot[];
}> {
  const now = new Date();
  const todayKey = getBusinessDateKey(now);
  const horizonDate = new Date(
    now.getTime() + bookingConfig.maxBookingHorizonDays * 24 * 60 * 60 * 1000,
  );
  const maxDateKey = getBusinessDateKey(horizonDate);

  if (dateKey < todayKey) {
    return { status: "past", slots: [] };
  }
  if (dateKey > maxDateKey) {
    return { status: "out_of_horizon", slots: [] };
  }

  const candidates = generateCandidateSlotsForDate(dateKey);
  if (candidates.length === 0) {
    return { status: "unavailable", slots: [] };
  }

  const bookings = await readBookings();
  const dayBookings = bookings.filter((b) => b.dateKey === dateKey);

  if (dayBookings.length >= bookingConfig.dailyBookingLimit) {
    return { status: "fully_booked", slots: [] };
  }

  const minNoticeMs = bookingConfig.minAdvanceNoticeMinutes * 60 * 1000;
  const minAllowedStart = now.getTime() + minNoticeMs;

  const available: AvailableSlot[] = [];
  for (const candidate of candidates) {
    if (candidate.startUtc.getTime() < minAllowedStart) {
      continue;
    }

    const hasConflict = dayBookings.some((b) =>
      overlapsWithBuffer(
        candidate.startUtc,
        candidate.endUtc,
        new Date(b.startUtc),
        new Date(b.endUtc),
      ),
    );

    if (!hasConflict) {
      available.push({
        startUtc: candidate.startUtc.toISOString(),
        endUtc: candidate.endUtc.toISOString(),
        businessTimeLabel: formatSlotRange(
          candidate.startUtc,
          candidate.endUtc,
          bookingConfig.businessTimeZone,
        ),
        visitorTimeLabel: formatSlotRange(
          candidate.startUtc,
          candidate.endUtc,
          visitorTimeZone,
        ),
      });
    }
  }

  if (available.length === 0) {
    return {
      status: dayBookings.length > 0 ? "fully_booked" : "unavailable",
      slots: [],
    };
  }

  return { status: "available", slots: available };
}

export async function getMonthAvailability(
  year: number,
  monthZeroBased: number,
  visitorTimeZone: string,
): Promise<{
  todayKey: string;
  maxDateKey: string;
  days: MonthDayAvailability[];
}> {
  const now = new Date();
  const todayKey = getBusinessDateKey(now);
  const maxDateKey = getBusinessDateKey(
    new Date(
      now.getTime() + bookingConfig.maxBookingHorizonDays * 24 * 60 * 60 * 1000,
    ),
  );

  const daysInMonth = new Date(year, monthZeroBased + 1, 0).getDate();
  const bookings = await readBookings();

  const minNoticeMs = bookingConfig.minAdvanceNoticeMinutes * 60 * 1000;
  const minAllowedStart = now.getTime() + minNoticeMs;

  const days: MonthDayAvailability[] = [];

  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateKey = `${year}-${String(monthZeroBased + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    if (dateKey < todayKey) {
      days.push({ dateKey, day, status: "past", availableCount: 0 });
      continue;
    }
    if (dateKey > maxDateKey) {
      days.push({ dateKey, day, status: "out_of_horizon", availableCount: 0 });
      continue;
    }

    const candidates = generateCandidateSlotsForDate(dateKey);
    if (candidates.length === 0) {
      days.push({ dateKey, day, status: "unavailable", availableCount: 0 });
      continue;
    }

    const dayBookings = bookings.filter((b) => b.dateKey === dateKey);
    if (dayBookings.length >= bookingConfig.dailyBookingLimit) {
      days.push({ dateKey, day, status: "fully_booked", availableCount: 0 });
      continue;
    }

    let availableCount = 0;
    for (const candidate of candidates) {
      if (candidate.startUtc.getTime() < minAllowedStart) continue;
      const conflict = dayBookings.some((b) =>
        overlapsWithBuffer(
          candidate.startUtc,
          candidate.endUtc,
          new Date(b.startUtc),
          new Date(b.endUtc),
        ),
      );
      if (!conflict) availableCount += 1;
    }

    if (availableCount === 0) {
      days.push({
        dateKey,
        day,
        status: dayBookings.length > 0 ? "fully_booked" : "unavailable",
        availableCount: 0,
      });
    } else {
      days.push({ dateKey, day, status: "available", availableCount });
    }
  }

  void visitorTimeZone;
  return { todayKey, maxDateKey, days };
}

export type CreateBookingInput = {
  idempotencyKey: string;
  dateKey: string;
  startUtc: string;
  visitorTimeZone: string;
  format: string;
  name: string;
  company: string;
  website: string;
  email: string;
  phone: string;
  sector: string;
  location: string;
  topic: string;
};

export type CreateBookingResult =
  | { ok: true; booking: StoredBooking; deduplicated: boolean }
  | { ok: false; status: number; error: string };

export async function createBookingAtomic(
  input: CreateBookingInput,
): Promise<CreateBookingResult> {
  return withStoreLock(async () => {
    const bookings = await readBookings();

    // Idempotency check (prevents duplicate submission by same visitor)
    const existingByIdempotency = bookings.find(
      (b) => b.idempotencyKey === input.idempotencyKey,
    );
    if (existingByIdempotency) {
      return { ok: true, booking: existingByIdempotency, deduplicated: true };
    }

    const { status, slots } = await getDateSlots(
      input.dateKey,
      input.visitorTimeZone,
    );

    if (status !== "available") {
      return {
        ok: false,
        status: 409,
        error: "No available times remain on the selected date.",
      };
    }

    const matchedSlot = slots.find((s) => s.startUtc === input.startUtc);
    if (!matchedSlot) {
      return {
        ok: false,
        status: 409,
        error:
          "That time slot is no longer available. Please choose another time.",
      };
    }

    const newBooking: StoredBooking = {
      id: `UST-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
      idempotencyKey: input.idempotencyKey,
      dateKey: input.dateKey,
      startUtc: matchedSlot.startUtc,
      endUtc: matchedSlot.endUtc,
      durationMinutes: bookingConfig.callDurationMinutes,
      businessTimeZone: bookingConfig.businessTimeZone,
      visitorTimeZone: isValidTimeZone(input.visitorTimeZone)
        ? input.visitorTimeZone
        : bookingConfig.businessTimeZone,
      format: input.format,
      name: input.name,
      company: input.company,
      website: input.website,
      email: input.email,
      phone: input.phone,
      sector: input.sector,
      location: input.location,
      topic: input.topic,
      createdAtUtc: new Date().toISOString(),
    };

    bookings.push(newBooking);
    await writeBookings(bookings);

    return { ok: true, booking: newBooking, deduplicated: false };
  });
}
