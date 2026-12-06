"use client";

import Link from "next/link";
import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { duration, easing } from "@/lib/animations";

type Variant = "primary" | "ghost";

type MagneticButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  intensity?: number; // 0 to 1, strength of magnetic pull
  asChild?: boolean;
};

/**
 * MagneticButton: a premium button that subtly pulls toward the cursor on hover.
 * Adds tactile, high-end micro-interaction feel.
 */
export function MagneticButton({
  children,
  href,
  variant = "primary",
  className = "",
  intensity = 0.4,
  asChild = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current || !isHovered) return;
      const rect = ref.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      ref.current.style.transform = `translate(${x * intensity}px, ${y * intensity}px)`;
    },
    [intensity],
  );

  const handleMouseLeave = useCallback(() => {
    if (ref.current) {
      ref.current.style.transform = "";
    }
  }, []);

  const base =
    "relative inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-6 py-3 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-accent active:scale-[0.96]";

  const variants = {
    primary:
      "bg-accent text-bg-primary hover:bg-accent-hover hover:shadow-glass-lg active:bg-accent-dim",
    ghost:
      "border border-accent/30 text-accent hover:bg-accent-subtle hover:border-accent/60 active:bg-accent/10",
  };

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        handleMouseLeave();
      }}
      onMouseMove={handleMouseMove}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 20,
        ...duration,
      }}
      className={className}
      style={{ willChange: "transform" }}
    >
      {href ? (
        <Link
          href={href}
          className={`${base} ${variants[variant]} ${className}`}
        >
          {children}
        </Link>
      ) : (
        <button
          type="button"
          className={`${base} ${variants[variant]} ${className}`}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}

export default MagneticButton;
