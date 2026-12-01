import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type QuestionSectionProps = {
  id: string;
  question: string;
  directAnswer: string;
  children?: ReactNode;
  className?: string;
  innerClassName?: string;
};

/**
 * Main content block: question-style H2, direct answer first, then supporting detail.
 */
export function QuestionSection({
  id,
  question,
  directAnswer,
  children,
  className = "",
  innerClassName = "",
}: QuestionSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      className={`py-[100px] ${className}`}
      aria-labelledby={headingId}
    >
      <Container className={innerClassName}>
        <h2 id={headingId} className="type-section text-base-content">
          {question}
        </h2>
        <p className="type-lead mt-4 max-w-3xl">{directAnswer}</p>
        {children ? (
          <div className="type-body mt-6 max-w-3xl text-base-content/80">{children}</div>
        ) : null}
      </Container>
    </section>
  );
}