interface DividerProps {
  orientation?: "horizontal" | "vertical";
  spacing?: "none" | "sm" | "md" | "lg";
  className?: string;
}

const spacingStyles = {
  horizontal: {
    none: "",
    sm: "my-2",
    md: "my-4",
    lg: "my-8",
  },
  vertical: {
    none: "",
    sm: "mx-2",
    md: "mx-4",
    lg: "mx-8",
  },
};

export function Divider({
  orientation = "horizontal",
  spacing = "md",
  className = "",
}: DividerProps) {
  const baseStyles = "border-neutral-200";

  if (orientation === "vertical") {
    return (
      <div
        className={`${baseStyles} border-l ${spacingStyles.vertical[spacing]} ${className}`}
        role="separator"
        aria-orientation="vertical"
      />
    );
  }

  return (
    <hr
      className={`${baseStyles} border-t ${spacingStyles.horizontal[spacing]} ${className}`}
      role="separator"
    />
  );
}
