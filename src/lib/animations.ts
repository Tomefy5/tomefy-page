/**
 * Centralized motion & animation tokens.
 * Single source of truth for easing, duration, and variant presets.
 * Keeps the frontend scalable: change one value, update the whole site.
 */

export const easing = {
  // Premium, expressive curves
  gentle: [0.23, 1, 0.32, 1],      // ease-out feel, smooth deceleration
  snappy: [0.4, 0, 0.2, 1],        // quick start, soft end
  bouncy: [0.68, -0.55, 0.265, 1.55], // subtle bounce for playful moments
  elastic: [0.34, 1.56, 0.64, 1],  // elastic entrance
  standard: [0.25, 0.1, 0.25, 1],  // default material-like
} as const;

export const duration = {
  instant: 0.1,
  fast: 0.25,
  normal: 0.4,
  slow: 0.6,
  cinematic: 1.0,
} as const;

export const motion = {
  // Entrance variants (used by MotionWrapper & page transitions)
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  fadeInUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },
  fadeInDown: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.94 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.94 },
  },
  slideInLeft: {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 30 },
  },
  slideInRight: {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -30 },
  },
} as const;

export const stagger = {
  children: 0.08,
  section: 0.12,
} as const;

/**
 * CSS transition shorthand for non-Framer-Motion components.
 * Usage: className="transition-[transform,opacity] duration-300 ease-[easing-name]"
 */
export const cssTransitions = {
  all: "all",
  transformOpacity: "transform, opacity",
  color: "color, background-color, border-color",
} as const;

export const reducedMotionMedia = "(prefers-reduced-motion: reduce)";
