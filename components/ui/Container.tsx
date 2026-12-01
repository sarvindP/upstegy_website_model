import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`hero-fold-gutter mx-auto w-full ${className}`}>
      {children}
    </div>
  );
}