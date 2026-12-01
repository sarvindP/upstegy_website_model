import type { ComponentProps, ReactNode } from "react";

type SectionEyebrowProps = Omit<ComponentProps<"p">, "children"> & {
  children: ReactNode;
  /** Extra classes on the brand star (e.g. disable rotation). */
  starClassName?: string;
};

export function SectionEyebrow(_props: SectionEyebrowProps) {
  void _props;
  return null;
}