/**
 * Animation Presets for Framer Motion
 * Reusable animation configurations
 */

import type { Variants, Transition } from "framer-motion";

// Transition Presets
export const transitions = {
  instant: {
    duration: 0,
  },
  fast: {
    duration: 0.15,
    ease: [0, 0, 0.2, 1],
  },
  base: {
    duration: 0.25,
    ease: [0, 0, 0.2, 1],
  },
  moderate: {
    duration: 0.35,
    ease: [0, 0, 0.2, 1],
  },
  slow: {
    duration: 0.5,
    ease: [0, 0, 0.2, 1],
  },
  elastic: {
    duration: 0.5,
    ease: [0.68, -0.55, 0.265, 1.55],
  },
  bounce: {
    duration: 0.5,
    ease: [0.34, 1.56, 0.64, 1],
  },
  smooth: {
    duration: 0.4,
    ease: [0.25, 0.1, 0.25, 1],
  },
} as const satisfies Record<string, Transition>;

// Fade Variants
export const fadeVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

// Slide Variants
export const slideUpVariants: Variants = {
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -20, opacity: 0 },
};

export const slideDownVariants: Variants = {
  initial: { y: -20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: 20, opacity: 0 },
};

export const slideLeftVariants: Variants = {
  initial: { x: 20, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -20, opacity: 0 },
};

export const slideRightVariants: Variants = {
  initial: { x: -20, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: 20, opacity: 0 },
};

// Scale Variants
export const scaleVariants: Variants = {
  initial: { scale: 0.95, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0.95, opacity: 0 },
};

export const scaleUpVariants: Variants = {
  initial: { scale: 0.8, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 1.2, opacity: 0 },
};

export const scaleDownVariants: Variants = {
  initial: { scale: 1.2, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0.8, opacity: 0 },
};

// Rotate Variants
export const rotateVariants: Variants = {
  initial: { rotate: -10, opacity: 0 },
  animate: { rotate: 0, opacity: 1 },
  exit: { rotate: 10, opacity: 0 },
};

// Blur Variants
export const blurVariants: Variants = {
  initial: { filter: "blur(10px)", opacity: 0 },
  animate: { filter: "blur(0px)", opacity: 1 },
  exit: { filter: "blur(10px)", opacity: 0 },
};

// Stagger Container
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

// Modal Variants
export const modalVariants: Variants = {
  initial: { scale: 0.9, opacity: 0, y: 20 },
  animate: {
    scale: 1,
    opacity: 1,
    y: 0,
    transition: transitions.smooth,
  },
  exit: {
    scale: 0.9,
    opacity: 0,
    y: 20,
    transition: transitions.fast,
  },
};

// Drawer Variants
export const drawerVariants = {
  top: {
    initial: { y: "-100%" },
    animate: { y: 0 },
    exit: { y: "-100%" },
  },
  bottom: {
    initial: { y: "100%" },
    animate: { y: 0 },
    exit: { y: "100%" },
  },
  left: {
    initial: { x: "-100%" },
    animate: { x: 0 },
    exit: { x: "-100%" },
  },
  right: {
    initial: { x: "100%" },
    animate: { x: 0 },
    exit: { x: "100%" },
  },
} as const;
