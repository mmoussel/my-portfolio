import { Variants } from "framer-motion";

export const baseTransition = {
  duration: 0.5,
  ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
};

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: baseTransition },
};

export const fadeInDown: Variants = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0, transition: baseTransition },
};

export const fadeInScale: Variants = {
  initial: { opacity: 0, scale: 0.85 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { ...baseTransition, duration: 0.4 },
  },
};

export const springPop: Variants = {
  initial: { opacity: 0, scale: 0 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 200, damping: 15, delay: 0.15 },
  },
};

export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

// For long lists, where staggerContainer would keep the last items waiting.
export const denseStaggerContainer: Variants = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.03 },
  },
};

export const introContainer: Variants = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.08 },
  },
};

export const staggerItem: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: baseTransition },
};

export const staggerItemDown: Variants = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0, transition: baseTransition },
};
