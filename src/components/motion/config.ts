import type { Transition, Variants } from "motion/react";

/** Shared timing for the whole site. Change values here, not in components. */
export const EASE = [0.16, 1, 0.3, 1] as const;
export const DURATION = { quick: 0.35, base: 0.7, slow: 1.1 };
export const STAGGER = 0.07;
export const VIEWPORT = { once: true, amount: 0.25 } as const;

const base: Transition = { duration: DURATION.base, ease: EASE };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: base },
};
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: STAGGER } },
};
export const wordRise: Variants = {
  hidden: { y: "112%", rotate: 4 },
  show: { y: "0%", rotate: 0, transition: { duration: DURATION.slow, ease: EASE } },
};
export const unmask: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0% round 1.2rem)" },
  show: { clipPath: "inset(0% 0% 0% 0% round 1.2rem)", transition: { duration: DURATION.slow, ease: EASE } },
};
export const settle: Variants = {
  hidden: { scale: 1.18 },
  show: { scale: 1, transition: { duration: DURATION.slow * 1.3, ease: EASE } },
};
