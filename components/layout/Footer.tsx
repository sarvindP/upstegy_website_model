"use client";

import { usePathname } from "next/navigation";
import ElectronFooter from "@/src/sections/footer/App";

export function Footer() {
  const pathname = usePathname();
  if (pathname === "/prive") return null;

  return <ElectronFooter />;
}
