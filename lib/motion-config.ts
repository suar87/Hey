/**
 * Motion Configuration
 * Global motion and animation settings
 */

export const motionConfig = {
  // Reduce motion for accessibility
  reducedMotion: {
    transition: { duration: 0.01 },
    initial: {},
    animate: {},
    exit: {},
  },

  // Page transitions
  pageTransition: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.3, ease: [0, 0, 0.2, 1] },
  },

  // Scroll-based animations
  scrollReveal: {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.5, ease: [0, 0, 0.2, 1] },
  },

  // Hover interactions
  hover: {
    scale: 1.05,
    transition: { duration: 0.2, ease: [0, 0, 0.2, 1] },
  },

  tap: {
    scale: 0.95,
    transition: { duration: 0.1, ease: [0, 0, 0.2, 1] },
  },

  // Layout animations
  layout: {
    type: "spring" as const,
    stiffness: 300,
    damping: 30,
  },
} as const;

export const springConfig = {
  default: { type: "spring" as const, stiffness: 300, damping: 30 },
  gentle: { type: "spring" as const, stiffness: 100, damping: 20 },
  stiff: { type: "spring" as const, stiffness: 500, damping: 40 },
  bouncy: { type: "spring" as const, stiffness: 400, damping: 10 },
} as const;
