"use client";

import { useInView } from "@/lib/useInView";
import { motion } from "framer-motion";
import { duration, easing } from "@/lib/animations";

type RevealTextProps = {
  children: string | React.ReactNode;
  mode?: "words" | "chars" | "lines";
  delay?: number;
  stagger?: number;
  className?: string;
  once?: boolean;
};

/**
 * RevealText: staggers the reveal of words, characters, or lines as they enter the viewport.
 * Creates a premium editorial reading rhythm.
 */
export default function RevealText({
  children,
  mode = "words",
  delay = 0,
  stagger = 0.04,
  className = "",
  once = true,
}: RevealTextProps) {
  const items =
    typeof children === "string"
      ? mode === "words"
        ? children.split(/\s+/)
        : mode === "chars"
        ? children.split("")
        : children.split("\n")
      : [children];

  const { ref, inView } = useInView({ once, margin: "-100px" });

  const itemElements = items.map((item, i) => (
    <motion.span
      key={i}
      initial={{ opacity: 0, y: 12 }}
      animate={
        inView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 12 }
      }
      transition={{
        delay: delay + i * stagger,
        duration: duration.normal,
        ease: easing.gentle,
      }}
      className="inline-block"
    >
      {item}{mode === "words" && i < items.length - 1 ? " " : ""}
    </motion.span>
  ));

  const Tag = mode === "lines" ? "div" : "span";

  return (
    <Tag ref={ref as never} className={className} style={{ display: "inline-flex", flexWrap: mode === "lines" ? "wrap" : "nowrap" }}>
      {itemElements}
    </Tag>
  );
}
