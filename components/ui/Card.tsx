import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  variant?: "default" | "outlined" | "elevated" | "glass";
  padding?: "none" | "sm" | "md" | "lg" | "xl";
  className?: string;
}

const variantStyles = {
  default: "bg-white border border-neutral-200",
  outlined: "bg-transparent border-2 border-neutral-300",
  elevated: "bg-white shadow-lg",
  glass: "glass-medium",
};

const paddingStyles = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
  xl: "p-12",
};

export function Card({
  children,
  variant = "default",
  padding = "md",
  className = "",
}: CardProps) {
  return (
    <div
      className={`rounded-xl ${variantStyles[variant]} ${paddingStyles[padding]} ${className}`}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className = "" }: CardHeaderProps) {
  return <div className={`mb-4 ${className}`}>{children}</div>;
}

interface CardBodyProps {
  children: ReactNode;
  className?: string;
}

export function CardBody({ children, className = "" }: CardBodyProps) {
  return <div className={className}>{children}</div>;
}

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export function CardFooter({ children, className = "" }: CardFooterProps) {
  return <div className={`mt-4 ${className}`}>{children}</div>;
}
