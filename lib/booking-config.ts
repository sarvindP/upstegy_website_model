export type WorkingWindow = {
  /** Minutes from midnight in businessTimeZone (e.g. 600 = 10:00 AM) */
  startMinutes: number;
  /** Minutes from midnight in businessTimeZone (e.g. 1140 = 7:00 PM) */
  endMinutes: number;
};

export type DateOverride = {
  /** Date key in YYYY-MM-DD (businessTimeZone) */
  date: string;
  /** If true, the entire date is blacked out */
  closed?: boolean;
  /** Optional custom working windows for this date */
  windows?: readonly WorkingWindow[];
};

export const bookingConfig = {
  businessTimeZone: "Asia/Kolkata",
  callDurationMinutes: 45,
  bufferMinutes: 15,
  minAdvanceNoticeMinutes: 120,
  maxBookingHorizonDays: 60,
  dailyBookingLimit: 6,
  /** 1 = Monday ... 6 = Saturday; 0 = Sunday (closed) */
  workingDays: [1, 2, 3, 4, 5, 6] as readonly number[],
  /** 10:00 AM – 1:00 PM and 2:00 PM – 7:00 PM IST */
  defaultWindows: [
    { startMinutes: 10 * 60, endMinutes: 13 * 60 },
    { startMinutes: 14 * 60, endMinutes: 19 * 60 },
  ] as readonly WorkingWindow[],
  /** Date-specific overrides or blackout dates (YYYY-MM-DD in Asia/Kolkata) */
  dateOverrides: [] as readonly DateOverride[],
  meetingFormats: [
    "Video call",
    "Phone call",
    "In person — Calicut office",
  ] as const,
} as const;

export const bookingTimeZones = [
  { value: "Asia/Kolkata", label: "India Standard Time (IST · UTC+5:30)" },
  { value: "Asia/Dubai", label: "Gulf Standard Time (GST · Dubai/UAE)" },
  { value: "Asia/Riyadh", label: "Arabia Standard Time (AST · Riyadh/KSA)" },
  { value: "Asia/Qatar", label: "Arabia Standard Time (AST · Doha/Qatar)" },
  { value: "Asia/Muscat", label: "Gulf Standard Time (GST · Muscat/Oman)" },
  { value: "Europe/London", label: "United Kingdom (GMT/BST)" },
  { value: "America/New_York", label: "US Eastern (ET)" },
  { value: "UTC", label: "Coordinated Universal Time (UTC)" },
] as const;
