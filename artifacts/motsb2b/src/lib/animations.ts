import type { Variants, Transition } from "framer-motion";

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUpTransition: Transition = { duration: 0.6, ease: smoothEase };
const fadeInTransition: Transition = { duration: 0.8, ease: "easeOut" };
const cardTransition: Transition = { duration: 0.3, ease: "easeOut" };

export const animations: Record<string, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: fadeUpTransition,
    },
  },
  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  },
  cardHover: {
    rest: { y: 0, borderColor: "rgba(11, 124, 134, 0.15)" },
    hover: {
      y: -4,
      borderColor: "rgba(11, 124, 134, 0.4)",
      transition: cardTransition,
    },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: fadeInTransition,
    },
  },
};
