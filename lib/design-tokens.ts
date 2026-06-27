/**
 * Design System Tokens
 * Centralized design tokens for consistent theming
 */

export const designTokens = {
  // Color Tokens
  colors: {
    neutral: {
      50: "var(--color-neutral-50)",
      100: "var(--color-neutral-100)",
      200: "var(--color-neutral-200)",
      300: "var(--color-neutral-300)",
      400: "var(--color-neutral-400)",
      500: "var(--color-neutral-500)",
      600: "var(--color-neutral-600)",
      700: "var(--color-neutral-700)",
      800: "var(--color-neutral-800)",
      900: "var(--color-neutral-900)",
      950: "var(--color-neutral-950)",
    },
    primary: {
      50: "var(--color-primary-50)",
      100: "var(--color-primary-100)",
      200: "var(--color-primary-200)",
      300: "var(--color-primary-300)",
      400: "var(--color-primary-400)",
      500: "var(--color-primary-500)",
      600: "var(--color-primary-600)",
      700: "var(--color-primary-700)",
      800: "var(--color-primary-800)",
      900: "var(--color-primary-900)",
      950: "var(--color-primary-950)",
    },
  },

  // Spacing Scale
  spacing: {
    0: "var(--space-0)",
    1: "var(--space-1)",
    2: "var(--space-2)",
    3: "var(--space-3)",
    4: "var(--space-4)",
    5: "var(--space-5)",
    6: "var(--space-6)",
    8: "var(--space-8)",
    10: "var(--space-10)",
    12: "var(--space-12)",
    16: "var(--space-16)",
    20: "var(--space-20)",
    24: "var(--space-24)",
    32: "var(--space-32)",
    40: "var(--space-40)",
    48: "var(--space-48)",
    56: "var(--space-56)",
    64: "var(--space-64)",
  },

  // Typography Scale
  fontSize: {
    xs: "var(--font-size-xs)",
    sm: "var(--font-size-sm)",
    base: "var(--font-size-base)",
    lg: "var(--font-size-lg)",
    xl: "var(--font-size-xl)",
    "2xl": "var(--font-size-2xl)",
    "3xl": "var(--font-size-3xl)",
    "4xl": "var(--font-size-4xl)",
    "5xl": "var(--font-size-5xl)",
    "6xl": "var(--font-size-6xl)",
    "7xl": "var(--font-size-7xl)",
    "8xl": "var(--font-size-8xl)",
    "9xl": "var(--font-size-9xl)",
  },

  // Border Radius
  borderRadius: {
    none: "var(--radius-none)",
    sm: "var(--radius-sm)",
    base: "var(--radius-base)",
    md: "var(--radius-md)",
    lg: "var(--radius-lg)",
    xl: "var(--radius-xl)",
    "2xl": "var(--radius-2xl)",
    "3xl": "var(--radius-3xl)",
    full: "var(--radius-full)",
  },

  // Shadow System
  shadows: {
    xs: "var(--shadow-xs)",
    sm: "var(--shadow-sm)",
    base: "var(--shadow-base)",
    md: "var(--shadow-md)",
    lg: "var(--shadow-lg)",
    xl: "var(--shadow-xl)",
    "2xl": "var(--shadow-2xl)",
    inner: "var(--shadow-inner)",
  },

  // Motion Tokens
  duration: {
    instant: "var(--duration-instant)",
    fast: "var(--duration-fast)",
    base: "var(--duration-base)",
    moderate: "var(--duration-moderate)",
    slow: "var(--duration-slow)",
    slower: "var(--duration-slower)",
    slowest: "var(--duration-slowest)",
  },

  easing: {
    linear: "var(--ease-linear)",
    in: "var(--ease-in)",
    out: "var(--ease-out)",
    inOut: "var(--ease-in-out)",
    elastic: "var(--ease-elastic)",
    bounce: "var(--ease-bounce)",
    smooth: "var(--ease-smooth)",
  },

  // Container Widths
  container: {
    sm: "var(--container-sm)",
    md: "var(--container-md)",
    lg: "var(--container-lg)",
    xl: "var(--container-xl)",
    "2xl": "var(--container-2xl)",
  },

  // Z-Index Scale
  zIndex: {
    base: "var(--z-base)",
    dropdown: "var(--z-dropdown)",
    sticky: "var(--z-sticky)",
    overlay: "var(--z-overlay)",
    modal: "var(--z-modal)",
    popover: "var(--z-popover)",
    tooltip: "var(--z-tooltip)",
    notification: "var(--z-notification)",
    max: "var(--z-max)",
  },
} as const;

export type DesignTokens = typeof designTokens;
