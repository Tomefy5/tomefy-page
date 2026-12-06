"use client";

import { useInView } from "@/lib/useInView";
import { motion } from "framer-motion";
import {
  duration,
  easing,
  motion as motionVariants,
  stagger,
} from "@/lib/animations";

type VariantName = keyof typeof motionVariants;

type MotionWrapperProps = {
  children: React.ReactNode;
  variant?: VariantName;
  delay?: number;
  className?: string;
  as?: keyof HTMLElementTagNameMap;
  once?: boolean;
  margin?: string;
  staggerChildren?: number;
};

/**
 * MotionWrapper: unified entrance animation component.
 * Uses framer-motion under the hood with centralized variant tokens.
 * Supports staggered children via `staggerChildren`.
 */
export default function MotionWrapper({
  children,
  variant = "fadeInUp",
  delay = 0,
  className = "",
  as: Tag = "div",
  once = true,
  margin = "-100px",
  staggerChildren,
}: MotionWrapperProps) {
  const { ref, inView } = useInView({ once, margin });

  const variantConfig = motionVariants[variant];

  return (
    <motion.div
      ref={ref as never}
      initial={variantConfig.initial}
      animate={
        inView
          ? {
              ...variantConfig.animate,
              transition: {
                delay,
                duration: duration.normal,
                ease: easing.gentle,
                ...(staggerChildren
                  ? {
                      staggerChildren,
                      delayChildren: delay + 0.05,
                    }
                  : {}),
              },
            }
          : variantConfig.exit
      }
      exit={variantConfig.exit}
      transition={{
        duration: duration.normal,
        ease: easing.gentle,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
