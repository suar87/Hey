/**
 * GSAP Animation Presets
 * Reusable GSAP configurations
 */

export const gsapEasing = {
  linear: "none",
  easeIn: "power1.in",
  easeOut: "power1.out",
  easeInOut: "power1.inOut",
  easeInQuad: "power2.in",
  easeOutQuad: "power2.out",
  easeInOutQuad: "power2.inOut",
  easeInCubic: "power3.in",
  easeOutCubic: "power3.out",
  easeInOutCubic: "power3.inOut",
  easeInQuart: "power4.in",
  easeOutQuart: "power4.out",
  easeInOutQuart: "power4.inOut",
  elastic: "elastic.out(1, 0.3)",
  bounce: "bounce.out",
  back: "back.out(1.7)",
  smooth: "power2.out",
} as const;

export const gsapDuration = {
  instant: 0,
  fast: 0.15,
  base: 0.25,
  moderate: 0.35,
  slow: 0.5,
  slower: 0.75,
  slowest: 1,
} as const;

export const fadeInConfig = {
  opacity: 0,
  duration: gsapDuration.base,
  ease: gsapEasing.easeOut,
};

export const slideUpConfig = {
  y: 20,
  opacity: 0,
  duration: gsapDuration.base,
  ease: gsapEasing.easeOut,
};

export const slideDownConfig = {
  y: -20,
  opacity: 0,
  duration: gsapDuration.base,
  ease: gsapEasing.easeOut,
};

export const scaleInConfig = {
  scale: 0.95,
  opacity: 0,
  duration: gsapDuration.base,
  ease: gsapEasing.easeOut,
};

export const staggerConfig = {
  amount: 0.3,
  from: "start",
  ease: gsapEasing.easeOut,
};
