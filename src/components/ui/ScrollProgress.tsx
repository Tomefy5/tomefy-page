"use client";

import { useEffect, useState, useCallback } from "react";

/**
 * ScrollProgress: a thin top bar showing page read progress.
 * Subtle, premium, accessible (hidden from screen readers).
 */
export default function ScrollProgress({
  className = "",
  height = 2,
  color = "var(--color-accent)",
}: {
  className?: string;
  height?: number;
  color?: string;
}) {
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const heightDoc =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = heightDoc ? (winScroll / heightDoc) * 100 : 0;
    setProgress(scrolled);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div
      className={`fixed top-0 left-0 z-[60] h-[${height}px] w-full overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-accent via-accent-secondary to-accent transition-all duration-100 ease-linear"
        style={{ transform: `scaleX(${progress / 100})`, transformOrigin: "left" }}
      />
    </div>
  );
}
