"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { duration, easing } from "@/lib/animations";

type MarqueeProps = {
  items: string[];
  className?: string;
  speed?: number; // pixels per second
  pauseOnHover?: boolean;
};

/**
 * Marquee: continuous horizontal scrolling text for editorial immersion.
 * Duplicates content to create a seamless loop.
 */
export default function Marquee({
  items,
  className = "",
  speed = 40,
  pauseOnHover = true,
}: MarqueeProps) {
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const contentWidth = track.scrollWidth / 2; // duplicated content
    const durationSec = contentWidth / speed;

    track.style.animation = `marquee ${durationSec}s linear infinite`;
    if (isPaused) {
      track.style.animationPlayState = "paused";
    }

    return () => {
      track.style.animation = "";
    };
  }, [speed, isPaused, items.length]);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={pauseOnHover ? () => setIsPaused(true) : undefined}
      onMouseLeave={pauseOnHover ? () => setIsPaused(false) : undefined}
    >
      <div className="aria-hidden=true">
        <motion.div
          ref={trackRef}
          className="flex items-center gap-8 whitespace-nowrap will-change-transform"
          style={{ display: "flex" }}
        >
          {items.map((item, i) => (
            <span key={i} className="text-text-tertiary tracking-widest uppercase text-xs md:text-sm">
              {item}
            </span>
          ))}
          {items.map((item, i) => (
            <span key={`dup-${i}`} className="text-text-tertiary tracking-widest uppercase text-xs md:text-sm opacity-60">
              {item}
            </span>
          ))}
        </motion.div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
