import { ReactNode } from "react";

interface TypographyProps {
  children: ReactNode;
  variant?:
    | "display-lg"
    | "display-md"
    | "display-sm"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "body-lg"
    | "body"
    | "body-sm"
    | "caption"
    | "overline";
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
}

const variantStyles = {
  "display-lg":
    "text-8xl font-bold tracking-tighter leading-none text-neutral-950",
  "display-md":
    "text-6xl font-bold tracking-tighter leading-none text-neutral-950",
  "display-sm":
    "text-5xl font-bold tracking-tight leading-tight text-neutral-950",
  h1: "text-4xl font-bold tracking-tight leading-tight text-neutral-900",
  h2: "text-3xl font-semibold tracking-tight leading-tight text-neutral-900",
  h3: "text-2xl font-semibold tracking-normal leading-snug text-neutral-900",
  h4: "text-xl font-semibold tracking-normal leading-snug text-neutral-900",
  h5: "text-lg font-medium tracking-normal leading-normal text-neutral-800",
  h6: "text-base font-medium tracking-normal leading-normal text-neutral-800",
  "body-lg": "text-lg font-normal tracking-normal leading-relaxed text-neutral-700",
  body: "text-base font-normal tracking-normal leading-normal text-neutral-700",
  "body-sm": "text-sm font-normal tracking-normal leading-normal text-neutral-600",
  caption: "text-xs font-normal tracking-wide leading-normal text-neutral-500",
  overline:
    "text-xs font-medium tracking-widest leading-normal uppercase text-neutral-600",
};

const variantElements = {
  "display-lg": "h1",
  "display-md": "h1",
  "display-sm": "h2",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  "body-lg": "p",
  body: "p",
  "body-sm": "p",
  caption: "span",
  overline: "span",
} as const;

export function Typography({
  children,
  variant = "body",
  className = "",
  as,
}: TypographyProps) {
  const Tag = (as || variantElements[variant]) as keyof JSX.IntrinsicElements;

  return <Tag className={`${variantStyles[variant]} ${className}`}>{children}</Tag>;
}
