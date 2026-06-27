import { ReactNode } from "react";

interface BackgroundProps {
  children?: ReactNode;
  className?: string;
}

/**
 * @deprecated Use CinematicBackground instead for atmospheric effects
 */
export function Background({ children, className = "" }: BackgroundProps) {
  return <div className={`fixed inset-0 -z-10 ${className}`}>{children}</div>;
}
