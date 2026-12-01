import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";

type InteriorChromeProps = {
  children: ReactNode;
};

export function InteriorChrome({ children }: InteriorChromeProps) {
  return (
    <>
      <SiteHeader variant="solid" heroGutter />
      {children}
    </>
  );
}