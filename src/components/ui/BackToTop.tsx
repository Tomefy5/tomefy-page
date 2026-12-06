"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { duration, easing } from "@/lib/animations";

/**
 * BackToTop: appears after scrolling down, smoothly returns user to top.
 * Premium micro-interaction with fade + scale entrance.
 */
export default function BackToTop({
  threshold = 300,
  className = "",
}: {
  threshold?: number;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);

  const handleScroll = useCallback(() => {
    setVisible(window.scrollY > threshold);
  }, [threshold]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: visible ? 1 : 0, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{
        duration: duration.fast,
        ease: easing.gentle,
      }}
      className={`fixed bottom-8 right-8 z-[50] ${className}`}
    >
      <Link
        href="#main-content"
        className="flex items-center justify-center h-12 w-12 rounded-full bg-bg-elevated border border-border-glass backdrop-blur-md text-text-secondary hover:text-accent hover:border-accent/40 hover:shadow-glass-lg transition-all duration-200 focus-visible:outline-2 focus-visible:outline-accent"
        aria-label="Back to top"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <polyline points="18 6 12 12 6 6" />
        </svg>
      </Link>
    </motion.div>
  );
}
