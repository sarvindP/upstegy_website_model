import { DM_Sans } from "next/font/google";

/** Sans-serif: navigation, body, and primary headings */
export const fontSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "700"],
});