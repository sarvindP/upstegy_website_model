import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  ariaLabelledby?: string;
};

export function Section({
  id,
  children,
  className = "",
  containerClassName = "",
  ariaLabelledby,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-[100px] ${className}`}
      aria-labelledby={ariaLabelledby}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}