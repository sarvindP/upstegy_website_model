import { InteriorChrome } from "@/components/layout/InteriorChrome";

type InteriorShellProps = {
  children: React.ReactNode;
};

export function InteriorShell({ children }: InteriorShellProps) {
  return (
    <InteriorChrome>
      <div className="bg-base-100">{children}</div>
    </InteriorChrome>
  );
}