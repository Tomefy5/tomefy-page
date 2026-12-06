"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { duration, easing } from "@/lib/animations";

const variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

/**
 * PageTransition wraps page children with smooth route transitions.
 * Uses framer-motion AnimatePresence for entrance/exit animations.
 * Announces route changes to screen readers for accessibility.
 */
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [announced, setAnnounced] = useState(false);

  // Announce route change to screen readers
  useEffect(() => {
    if (announced) {
      setAnnounced(false);
      return;
    }
    setAnnounced(true);

    const ariaLive = document.createElement("div");
    ariaLive.setAttribute("aria-live", "polite");
    ariaLive.setAttribute("aria-atomic", "true");
    ariaLive.className = "sr-only";
    ariaLive.textContent = `Page changée. ${pathname}`;
    document.body.appendChild(ariaLive);
    setTimeout(() => document.body.removeChild(ariaLive), 1000);
  }, [pathname, announced]);

  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        key={pathname}
        initial={variants.initial}
        animate={variants.animate}
        exit={variants.exit}
        transition={{
          duration: duration.normal,
          ease: easing.gentle,
        }}
        className="min-h-[inherit]"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
