import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

export function Reveal({ children, className }: Props) {
  return <div data-reveal className={className}>{children}</div>;
}
