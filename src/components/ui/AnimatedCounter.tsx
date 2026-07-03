"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/lib/useInView";

type Props = {
  value: string;
  suffix?: string;
  className?: string;
};

function parseNumber(raw: string): { prefix: string; num: number; suffix: string } {
  const match = raw.match(/^([^0-9]*)([0-9,.]+)(.*)$/);
  if (!match) return { prefix: "", num: 0, suffix: raw };
  const num = parseFloat(match[2].replace(/,/g, ""));
  return { prefix: match[1], num: isNaN(num) ? 0 : num, suffix: match[3] };
}

export default function AnimatedCounter({ value, suffix: propSuffix, className = "" }: Props) {
  const [display, setDisplay] = useState("");
  const { ref, inView } = useInView({ once: true, margin: "-60px" });
  const startedRef = useRef(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;

    const { prefix, num, suffix } = parseNumber(value);
    const finalSuffix = propSuffix ?? suffix;
    const duration = 1200;
    const start = performance.now();
    const isFloat = value.includes(".");

    function animate(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = num * eased;

      if (isFloat) {
        setDisplay(`${prefix}${current.toFixed(1)}${finalSuffix}`);
      } else {
        setDisplay(`${prefix}${Math.round(current)}${finalSuffix}`);
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    }

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [inView, value, propSuffix]);

  return (
    <span ref={ref as never} className={className}>
      {inView ? display : "0"}
    </span>
  );
}
