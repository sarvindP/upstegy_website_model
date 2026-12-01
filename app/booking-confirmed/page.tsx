import type { Metadata } from "next";
import { BookingConfirmedView } from "@/components/booking/BookingConfirmedView";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Booking confirmed",
  description:
    "Your strategy call with Upstegy Consulting is booked. View confirmation details.",
  path: "/booking-confirmed",
  noIndex: true,
});

export default function BookingConfirmedPage() {
  return (
    <main
      id="main"
      className="flex min-h-[75vh] items-center justify-center bg-white px-5 py-16 text-base-content md:py-24"
    >
      <BookingConfirmedView />
    </main>
  );
}
