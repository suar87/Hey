import { ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
}

export function SectionHeading({
  children,
  level = 2,
  className = "",
}: SectionHeadingProps) {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;

  return <Tag className={className}>{children}</Tag>;
}
