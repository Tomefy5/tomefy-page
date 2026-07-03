"use client";

import { useEffect, useRef } from "react";

export default function CursorFollower() {
  const ref = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -200, y: -200 });
  const targetRef = useRef({ x: -200, y: -200 });
  const rafRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || "ontouchstart" in window) {
      if (ref.current) ref.current.style.display = "none";
      return;
    }

    const onMouse = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", onMouse, { passive: true });

    function animate() {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.04;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.04;

      if (ref.current) {
        ref.current.style.transform = `translate(${posRef.current.x - 150}px, ${posRef.current.y - 150}px)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    }

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 z-[-1] h-[300px] w-[300px] rounded-full opacity-40"
      style={{
        background:
          "radial-gradient(circle at center, rgba(201, 169, 255, 0.25), transparent 70%)",
        willChange: "transform",
      }}
      aria-hidden="true"
    />
  );
}
