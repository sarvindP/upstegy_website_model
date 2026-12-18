import { Manrope } from "next/font/google";

/** Body & UI font (Manrope variable 200..800) */
export const fontSans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});
