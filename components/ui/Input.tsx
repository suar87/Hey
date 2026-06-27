import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: "default" | "outlined" | "filled" | "glass";
  inputSize?: "sm" | "md" | "lg";
  error?: boolean;
}

const variantStyles = {
  default:
    "border border-neutral-300 bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20",
  outlined:
    "border-2 border-neutral-300 bg-transparent focus:border-primary-500",
  filled:
    "border-0 bg-neutral-100 focus:bg-neutral-200 focus:ring-2 focus:ring-primary-500/20",
  glass: "glass-light border-0 focus:ring-2 focus:ring-primary-500/20",
};

const sizeStyles = {
  sm: "h-8 px-3 text-sm rounded-md",
  md: "h-10 px-4 text-base rounded-lg",
  lg: "h-12 px-6 text-lg rounded-xl",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = "default",
      inputSize = "md",
      error = false,
      className = "",
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "w-full transition-all duration-base ease-out focus:outline-none disabled:opacity-50 disabled:pointer-events-none";

    const errorStyles = error
      ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
      : "";

    return (
      <input
        ref={ref}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[inputSize]} ${errorStyles} ${className}`}
        disabled={disabled}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
